#include "RigEngine.h"

namespace phreak
{

namespace
{
    juce::var object (std::initializer_list<std::pair<const char*, juce::var>> fields)
    {
        auto* o = new juce::DynamicObject();
        for (const auto& [name, value] : fields)
            o->setProperty (name, value);
        return o;
    }

    juce::var array (const std::vector<float>& values)
    {
        juce::Array<juce::var> a;
        a.ensureStorageAllocated ((int) values.size());
        for (const float v : values)
            a.add (std::isfinite (v) ? v : 0.0f);
        return a;
    }

    // Keep in sync with web/src/engine.ts (Param).
    enum Param { inputDb, drive, outputDb, gateOn, gateDb };
}

juce::String RigEngine::encode (const float* samples, int n)
{
    return juce::Base64::toBase64 (samples, (size_t) n * sizeof (float));
}

std::vector<float> RigEngine::decode (const juce::String& base64)
{
    juce::MemoryOutputStream bytes;
    if (! juce::Base64::convertFromBase64 (bytes, base64))
        return {};
    std::vector<float> samples (bytes.getDataSize() / sizeof (float));
    std::memcpy (samples.data(), bytes.getData(), samples.size() * sizeof (float));
    return samples;
}

RigEngine::RigEngine (double rate, int block) : sampleRate (rate), maxBlock (block)
{
    chain.prepare (sampleRate, maxBlock, 2);
    cab.prepare ({ sampleRate, (juce::uint32) maxBlock, 2 });
    loopback.prepare (sampleRate);
}

juce::var RigEngine::latency() const
{
    return object ({ { "latency", chain.getLatencySamples() } });
}

juce::var RigEngine::handle (const juce::var& m)
{
    const auto type = m["type"].toString();
    const auto number = [&m] (const char* name) { return (float) (double) m[name]; };
    const auto flag = [&m] (const char* name) { return (bool) m[name]; };
    const auto index = [&m] (const char* name) { return (int) m[name]; };

    if (type == "param")
    {
        const float v = number ("value");
        switch (index ("id"))
        {
            case inputDb:  chain.setInputGainDb (v); break;
            case drive:    chain.setDrive (v); break;
            case outputDb: chain.setOutputGainDb (v); break;
            case gateOn:   chain.setGateEnabled (v > 0.5f); break;
            case gateDb:   chain.setGateThresholdDb (v); break;
            default:       break;
        }
    }
    else if (type == "tone")
        chain.setTone (number ("treble"), number ("mid"), number ("bass"));
    else if (type == "pedal-control")
    {
        // Only this thread replaces pedals, so the pointer stays good.
        if (auto* p = chain.getPedal (index ("slot")); p != nullptr && juce::isPositiveAndBelow (index ("index"), p->getNumControls()))
            p->setControl (index ("index"), number ("value"));
    }
    else if (type == "amp-control")
    {
        if (auto* a = chain.getCircuitAmp(); a != nullptr && juce::isPositiveAndBelow (index ("index"), a->getNumControls()))
            a->setControl (index ("index"), number ("value"));
    }
    else if (type == "fx-enable")
        chain.setPostEffectEnabled (index ("fx"), flag ("on"));
    else if (type == "fx-control")
    {
        if (auto* e = chain.getPostEffect (index ("fx")))
            e->setControl (index ("index"), number ("value"));
    }
    else if (type == "pedal-load")
        return loadPedal (m);
    else if (type == "amp-load")
        return loadAmp (m);
    else if (type == "amp-unload")
    {
        std::unique_ptr<CircuitAmp> old;
        const juce::ScopedLock sl (lock);
        old = chain.setCircuitAmp (nullptr);
        snapshot.amp.clear();
    }
    else if (type == "pedal-enable")
    {
        chain.setPedalEnabled (index ("slot"), flag ("on"));
        return latency();
    }
    else if (type == "pedal-unload" || type == "pedal-move")
    {
        const juce::ScopedLock sl (lock);
        if (probeSlot >= 0) // the page asks for its probe again
            if (auto* p = chain.getPedal (probeSlot))
                p->setProbe ("");
        probeSlot = -1;
        probeOk = false;

        constexpr int slots = AmpChain::numPedalSlots;
        if (type == "pedal-unload")
        {
            if (const int slot = index ("slot"); juce::isPositiveAndBelow (slot, slots))
            {
                chain.setPedal (slot, nullptr);
                snapshot.pedals[slot].clear();
            }
        }
        else if (const int from = index ("from"), to = index ("to");
                 juce::isPositiveAndBelow (from, slots) && juce::isPositiveAndBelow (to, slots))
        {
            chain.movePedal (from, to);
            for (int s = from, step = to > from ? 1 : -1; s != to; s += step)
                std::swap (snapshot.pedals[s], snapshot.pedals[s + step]);
        }
        return latency();
    }
    else if (type == "pedal-probe")
    {
        const juce::ScopedLock sl (lock);
        if (probeSlot >= 0)
            if (auto* p = chain.getPedal (probeSlot))
                p->setProbe ("");
        probeNode = m["node"].toString();
        probeSlot = probeNode.isEmpty() ? -1 : index ("slot");
        auto* p = chain.getPedal (probeSlot);
        probeOk = p != nullptr && p->setProbe (probeNode.toStdString());
        return object ({ { "ok", probeNode.isEmpty() || probeOk } });
    }
    else if (type == "looper-enable")
    {
        const juce::ScopedLock sl (lock);
        chain.setLooperEnabled (flag ("on"));
    }
    else if (type == "looper-cmd")
    {
        const juce::ScopedLock sl (lock);
        auto& l = chain.getLooper();
        switch (index ("cmd"))
        {
            case 0: l.press(); break;
            case 1: l.stop(); break;
            case 2: l.undo(); break;
            case 3: l.clear(); break;
            default: break;
        }
    }
    else if (type == "looper-gain")
    {
        const juce::ScopedLock sl (lock);
        chain.getLooper().setGain (number ("gain"));
    }
    else if (type == "cab")
    {
        const auto* channels = m["channels"].getArray();
        if (channels != nullptr && ! channels->isEmpty())
        {
            const auto first = decode ((*channels)[0].toString());
            if (first.empty())
                return {};
            juce::AudioBuffer<float> ir (juce::jmin (2, channels->size()), (int) first.size());
            ir.clear();
            for (int c = 0; c < ir.getNumChannels(); ++c)
            {
                const auto data = c == 0 ? first : decode ((*channels)[c].toString());
                ir.copyFrom (c, 0, data.data(), juce::jmin ((int) data.size(), ir.getNumSamples()));
            }
            cab.loadSamples (std::move (ir), (double) m["sampleRate"]);
        }
        const juce::ScopedLock sl (lock);
        cabOn = channels != nullptr;
    }
    else if (type == "sample")
    {
        auto next = decode (m["data"].toString());
        const juce::ScopedLock sl (lock);
        std::swap (sample, next); // the old one is freed after the lock
        samplePos = 0;
    }
    else if (type == "tuner")
        tunerOn.store (flag ("on"));
    else
        jassertfalse; // a message the page has and this doesn't

    return {};
}

juce::var RigEngine::loadPedal (const juce::var& m)
{
    const int slot = m["slot"];
    std::string error;
    juce::Array<juce::var> devices;
    auto pedal = std::make_unique<Pedal>();

    bool ok = juce::isPositiveAndBelow (slot, AmpChain::numPedalSlots);
    if (! ok)
        error = "no such pedal slot";
    ok = ok && pedal->load (m["netlist"].toString().toStdString(), error);
    if (ok)
    {
        if (const auto* knobs = m["knobs"].getArray())
            for (int i = 0; i < juce::jmin (knobs->size(), pedal->getNumControls()); ++i)
                pedal->setControl (i, (float) (double) (*knobs)[i]);
        ok = pedal->prepare (sampleRate, maxBlock, error);
    }
    if (ok)
    {
        for (int d = 0; d < pedal->getNumDevices(); ++d)
            devices.add (juce::String (pedal->getDeviceName (d)));
        std::vector<float> activity ((size_t) pedal->getNumDevices(), 0.0f);

        const juce::ScopedLock sl (lock);
        // An edited pedal keeps its probe if the node is still there.
        if (probeSlot == slot)
            probeOk = pedal->setProbe (probeNode.toStdString());
        chain.setPedal (slot, std::move (pedal));
        std::swap (snapshot.pedals[slot], activity);
    }
    return object ({ { "error", ok ? juce::var() : juce::var (juce::String (error)) },
                     { "latency", chain.getLatencySamples() },
                     { "devices", devices } });
}

juce::var RigEngine::loadAmp (const juce::var& m)
{
    std::string error;
    juce::Array<juce::var> devices;
    auto amp = std::make_unique<CircuitAmp>();

    bool ok = amp->load (m["netlist"].toString().toStdString(), error);
    if (ok)
    {
        if (const auto* knobs = m["knobs"].getArray())
            for (int i = 0; i < juce::jmin (knobs->size(), amp->getNumControls()); ++i)
                amp->setControl (i, (float) (double) (*knobs)[i]);
        ok = amp->prepare (sampleRate, maxBlock, error);
    }
    if (ok)
    {
        auto& preamp = amp->getPreamp();
        for (int d = 0; d < preamp.getNumDevices(); ++d)
            devices.add (juce::String (preamp.getDeviceName (d)));
        std::vector<float> activity ((size_t) preamp.getNumDevices(), 0.0f);

        const juce::ScopedLock sl (lock);
        amp = chain.setCircuitAmp (std::move (amp)); // the old one is freed after the lock
        std::swap (snapshot.amp, activity);
    }
    return object ({ { "error", ok ? juce::var() : juce::var (juce::String (error)) },
                     { "latency", chain.getLatencySamples() },
                     { "devices", devices } });
}

void RigEngine::process (const float* in, float* left, float* right, int n)
{
    juce::ScopedNoDenormals noDenormals;
    const juce::ScopedLock sl (lock);
    for (int start = 0; start < n; start += maxBlock)
        processBlock (in != nullptr ? in + start : nullptr, left + start, right + start,
                      juce::jmin (maxBlock, n - start));
}

void RigEngine::processBlock (const float* in, float* left, float* right, int n)
{
    float* channels[] = { left, right };

    const bool testing = loopbackMode.load();
    if (! testing && ! sample.empty())
        for (int i = 0; i < n; ++i)
        {
            left[i] = sample[samplePos];
            if (++samplePos == sample.size())
                samplePos = 0;
        }
    else if (in != nullptr)
        std::copy (in, in + n, left);
    else
        std::fill (left, left + n, 0.0f);

    if (testing)
    {
        loopback.process (channels, 1, 2, n);
        return;
    }

    for (int i = 0; i < n; ++i)
    {
        tap[(size_t) tapPos] = left[i];
        if (++tapPos == tapLength)
            tapPos = 0;
    }

    chain.processPreCab (channels, 1, n);
    std::copy (left, left + n, right);
    if (cabOn)
    {
        juce::dsp::AudioBlock<float> block (channels, 2, (size_t) n);
        cab.process (juce::dsp::ProcessContextReplacing<float> (block));
    }
    chain.processPostCab (channels, 2, n);

    inPeak = juce::jmax (inPeak, chain.inputPeak.load());
    outPeak = juce::jmax (outPeak, chain.outputPeak.load());
    minLimiter = juce::jmin (minLimiter, chain.limiterGain.load());
    sinceSnapshot += n;
    if (sinceSnapshot >= (int) (sampleRate / 30.0) && ! ready.load (std::memory_order_acquire))
        takeSnapshot();
}

void RigEngine::takeSnapshot()
{
    auto& s = snapshot;
    s.inputPeak = std::exchange (inPeak, 0.0f);
    s.outputPeak = std::exchange (outPeak, 0.0f);
    s.limiterGain = std::exchange (minLimiter, 1.0f);
    sinceSnapshot = 0;

    s.faults = 0;
    s.newtonFailures = 0;
    for (int slot = 0; slot < AmpChain::numPedalSlots; ++slot)
        if (auto* p = chain.getPedal (slot))
        {
            s.faults += p->getFaults();
            s.newtonFailures += p->getStats().newtonFailures;
            p->takeActivity (s.pedals[slot].data());
        }
    if (auto* a = chain.getCircuitAmp())
    {
        a->getPreamp().takeActivity (s.amp.data());
        s.ampPower = a->takePowerLevel();
        s.ampSupply = a->takeSupplyVolts();
    }
    else
        s.ampPower = s.ampSupply = 0.0f;

    auto* probed = probeOk ? chain.getPedal (probeSlot) : nullptr;
    s.hasProbe = probed != nullptr;
    if (probed != nullptr)
        probed->copyProbe (s.probe.data());

    s.hasDry = tunerOn.load();
    if (s.hasDry)
        std::rotate_copy (tap.begin(), tap.begin() + tapPos, tap.end(), s.dry.begin());

    const auto& l = chain.getLooper();
    s.looperState = l.isEnabled() ? 1 + (int) l.state() : 0;
    s.looperUndo = l.isEnabled() && l.canUndo();
    s.looperRedo = l.isEnabled() && l.canRedo();
    s.looperLength = l.lengthSamples();
    s.looperPosition = l.positionSamples();

    ready.store (true, std::memory_order_release);
}

juce::var RigEngine::poll()
{
    if (! ready.load (std::memory_order_acquire))
        return {};

    const auto& s = snapshot;
    juce::Array<juce::var> pedals;
    for (const auto& p : s.pedals)
        pedals.add (array (p));

    auto report = object ({
        { "inputPeak", s.inputPeak },
        { "outputPeak", s.outputPeak },
        { "limiterGain", s.limiterGain },
        { "pedalFaults", s.faults },
        { "pedalNewtonFailures", s.newtonFailures },
        { "pedalActivity", pedals },
        { "ampActivity", array (s.amp) },
        { "ampPower", s.ampPower },
        { "ampSupply", s.ampSupply },
        { "looper", object ({ { "state", s.looperState },
                              { "canUndo", s.looperUndo },
                              { "canRedo", s.looperRedo },
                              { "length", s.looperLength },
                              { "position", s.looperPosition } }) },
    });
    if (s.hasProbe && probeSlot >= 0)
        report.getDynamicObject()->setProperty ("probe", object ({
            { "slot", probeSlot },
            { "node", probeNode },
            { "samples", encode (s.probe.data(), (int) s.probe.size()) } }));
    if (s.hasDry)
        report.getDynamicObject()->setProperty ("dry", encode (s.dry.data(), (int) s.dry.size()));

    ready.store (false, std::memory_order_release);
    return report;
}

} // namespace phreak
