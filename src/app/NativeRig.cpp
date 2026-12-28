#include "NativeRig.h"
#include "MicPermission.h"

namespace
{
    juce::var object (std::initializer_list<std::pair<const char*, juce::var>> fields)
    {
        auto* o = new juce::DynamicObject();
        for (const auto& [name, value] : fields)
            o->setProperty (name, value);
        return o;
    }

    juce::var failed (const juce::String& why) { return object ({ { "failed", why } }); }

    juce::BigInteger firstChannels (int n)
    {
        juce::BigInteger bits;
        bits.setRange (0, n, true);
        return bits;
    }
}

NativeRig::NativeRig (std::function<void (juce::var)> e)
    : emit (std::move (e)),
      type (juce::AudioIODeviceType::createAudioIODeviceType_CoreAudio())
{
    type->scanForDevices();
    type->addListener (this);
    startTimerHz (30);
}

NativeRig::~NativeRig()
{
    stopTimer();
    type->removeListener (this);
    stop();
}

void NativeRig::handle (const juce::var& m, Reply reply)
{
    const auto kind = m["type"].toString();
    if (kind == "devices")
        reply (listDevices());
    else if (kind == "start")
        start (m, std::move (reply));
    else if (kind == "stop")
    {
        stop();
        reply ({});
    }
    else if (engine == nullptr)
        reply (failed ("the rig is off"));
    else if (kind == "channel")
    {
        inputChannel.store ((int) m["channel"]);
        reply ({});
    }
    else if (kind == "status")
        reply (status());
    else if (kind == "loopback")
    {
        if (loopbackReply != nullptr || inputName.isEmpty())
            return reply (failed (inputName.isEmpty() ? "no input" : "already measuring"));
        loopbackReply = std::move (reply);
        loopbackStarted = juce::Time::getMillisecondCounter();
        engine->setLoopbackMode (true);
        engine->loopback.request();
    }
    else
        reply (engine->handle (m));
}

juce::var NativeRig::listDevices() const
{
    const auto names = [this] (bool input)
    {
        juce::Array<juce::var> a;
        for (const auto& n : type->getDeviceNames (input))
            a.add (n);
        return a;
    };
    return object ({ { "inputs", names (true) }, { "outputs", names (false) } });
}

void NativeRig::start (const juce::var& options, Reply reply)
{
    const int request = ++startRequest;
    const bool noInput = options["noInput"];

    // Asked before opening anything: macOS also wants permission to open an
    // output that has inputs of its own (any interface), and until it's
    // answered the open would block, window and all.
    const auto output = options["output"].toString();
    const auto willOpen = output.isNotEmpty() ? output
                                              : type->getDeviceNames (false)[type->getDefaultDeviceIndex (false)];
    if (noInput && ! type->getDeviceNames (true).contains (willOpen))
        return reply (open (options));

    requestMicrophone ([self = juce::WeakReference<NativeRig> (this), request, noInput, options, reply] (bool granted)
    {
        if (self == nullptr)
            return;
        if (request != self->startRequest)
            reply (failed ("switched off meanwhile"));
        else if (! granted && ! noInput) // refused, an output still plays
            reply (failed ("Microphone access is off, so your guitar can't get in. Turn it on for PhreakGuitar Desktop in "
                           "System Settings > Privacy & Security > Microphone, then switch on again."));
        else
            reply (self->open (options));
    });
}

juce::var NativeRig::open (const juce::var& options)
{
    stop();
    const auto inputs = type->getDeviceNames (true), outputs = type->getDeviceNames (false);
    const auto systemDefault = [this] (const juce::StringArray& names, bool input)
    {
        return names[type->getDefaultDeviceIndex (input)];
    };

    inputName = {};
    if (! (bool) options["noInput"])
    {
        inputName = options["input"].toString();
        if (inputName.isEmpty())
            inputName = systemDefault (inputs, true);
        if (! inputs.contains (inputName))
            return failed (inputName.isEmpty() ? juce::String ("No audio input found: plug in your interface.")
                                               : inputName + " isn't connected. Pick another input.");
    }

    // With no output chosen, use the interface the guitar is plugged into
    // rather than the system's output: one device, one clock, and nothing
    // (an equaliser app, Bluetooth) in between.
    outputName = options["output"].toString();
    if (outputName.isEmpty())
        outputName = outputs.contains (inputName) ? inputName : systemDefault (outputs, false);
    if (! outputs.contains (outputName))
        return failed (outputName.isEmpty() ? juce::String ("No audio output found.")
                                            : outputName + " isn't connected. Pick another output.");

    device.reset (type->createDevice (outputName, inputName));
    if (device == nullptr)
        return failed ("Couldn't open " + outputName);

    // The rate the device already runs at, unless input and output need
    // another one in common.
    const auto rates = device->getAvailableSampleRates();
    double rate = device->getCurrentSampleRate();
    if (! rates.contains (rate) || rate > 96000.0)
        rate = rates.contains (48000.0) ? 48000.0 : rates.isEmpty() ? 44100.0 : rates.getFirst();

    int buffer = options["buffer"];
    const auto sizes = device->getAvailableBufferSizes();
    if (! sizes.isEmpty())
        buffer = *std::min_element (sizes.begin(), sizes.end(), [buffer] (int a, int b)
                                    { return std::abs (a - buffer) < std::abs (b - buffer); });

    const int numIn = inputName.isEmpty() ? 0 : juce::jmin (2, device->getInputChannelNames().size());
    const int numOut = juce::jmin (2, device->getOutputChannelNames().size());
    const auto error = device->open (firstChannels (numIn), firstChannels (numOut), rate, buffer);
    if (error.isNotEmpty())
    {
        device.reset();
        return failed (error);
    }

    inputChannel.store ((int) options["channel"]);
    const int block = device->getCurrentBufferSizeSamples();
    spare.assign ((size_t) juce::jmax (block, 4096), 0.0f);
    engine = std::make_unique<phreak::RigEngine> (device->getCurrentSampleRate(), block);
    rateChanged.store (false);
    device->start (this);
    return status();
}

void NativeRig::stop()
{
    ++startRequest;
    if (loopbackReply != nullptr)
        std::exchange (loopbackReply, nullptr) (failed ("switched off meanwhile"));
    if (device != nullptr)
    {
        device->stop();
        device->close();
        device.reset();
    }
    engine.reset();
}

juce::var NativeRig::status() const
{
    if (device == nullptr)
        return failed ("the rig is off");
    return object ({
        { "sampleRate", device->getCurrentSampleRate() },
        { "buffer", device->getCurrentBufferSizeSamples() },
        { "input", inputName },
        { "output", outputName },
        { "inputChannels", device->getActiveInputChannels().countNumberOfSetBits() },
        { "inputLatency", device->getInputLatencyInSamples() },
        { "outputLatency", device->getOutputLatencyInSamples() },
        { "dropouts", device->getXRunCount() },
    });
}

void NativeRig::audioDeviceIOCallbackWithContext (const float* const* in, int numIn, float* const* out, int numOut,
                                                  int n, const juce::AudioIODeviceCallbackContext&)
{
    if (numOut < 1 || n > (int) spare.size() || rateChanged.load())
    {
        for (int c = 0; c < numOut; ++c)
            std::fill (out[c], out[c] + n, 0.0f);
        return;
    }

    const int channel = inputChannel.load();
    const float* guitar = channel < numIn ? in[channel] : numIn > 0 ? in[0] : nullptr;
    float* right = numOut > 1 ? out[1] : spare.data();
    engine->process (guitar, out[0], right, n);

    if (numOut == 1)
        for (int i = 0; i < n; ++i)
            out[0][i] = 0.5f * (out[0][i] + right[i]);
    for (int c = 2; c < numOut; ++c)
        std::fill (out[c], out[c] + n, 0.0f);
}

void NativeRig::audioDeviceAboutToStart (juce::AudioIODevice* d)
{
    // Another app changed the device's rate: the circuits are solved for
    // the old one, so the page has to start the rig again.
    if (engine != nullptr && ! juce::approximatelyEqual (d->getCurrentSampleRate(), engine->getSampleRate()))
        rateChanged.store (true);
}

void NativeRig::audioDeviceError (const juce::String& message)
{
    juce::MessageManager::callAsync ([self = juce::WeakReference<NativeRig> (this), message]
    {
        if (self != nullptr && self->device != nullptr)
        {
            self->stop();
            self->emit (object ({ { "type", "stopped" }, { "why", message } }));
        }
    });
}

void NativeRig::audioDeviceListChanged()
{
    type->scanForDevices();
    if (device != nullptr
        && ((inputName.isNotEmpty() && ! type->getDeviceNames (true).contains (inputName))
            || ! type->getDeviceNames (false).contains (outputName)))
    {
        stop();
        emit (object ({ { "type", "stopped" }, { "why", "The audio interface was disconnected." } }));
    }
    emit (object ({ { "type", "devices" } }));
}

void NativeRig::timerCallback()
{
    if (engine == nullptr)
        return;
    if (rateChanged.load())
    {
        stop();
        emit (object ({ { "type", "restart" } }));
        return;
    }
    if (loopbackReply != nullptr)
        finishLoopback();
    if (auto report = engine->poll(); ! report.isVoid())
    {
        report.getDynamicObject()->setProperty ("type", "meters");
        emit (report);
    }
}

void NativeRig::finishLoopback()
{
    const auto& test = engine->loopback;
    if (! test.isFinished() && juce::Time::getMillisecondCounter() - loopbackStarted < 6000)
        return;
    engine->setLoopbackMode (false);
    const int delay = test.isFinished() ? test.medianDelay() : -1;
    std::exchange (loopbackReply, nullptr) (delay >= 0
        ? object ({ { "samples", delay } })
        : failed ("no clicks came back (input peak "
                  + juce::String (juce::Decibels::gainToDecibels (test.inputPeak()), 1)
                  + " dBFS); is the output patched into the input?"));
}
