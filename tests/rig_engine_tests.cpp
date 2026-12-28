#include <catch2/catch_approx.hpp>
#include <catch2/catch_test_macros.hpp>

#include "host/RigEngine.h"

using phreak::RigEngine;

namespace
{
constexpr double rate = 44100.0;

juce::var message (const char* json) { return juce::JSON::parse (juce::String (json)); }

juce::var load (const char* type, const char* path, std::vector<float> knobs, int slot = 0)
{
    auto* o = new juce::DynamicObject();
    o->setProperty ("type", type);
    o->setProperty ("slot", slot);
    o->setProperty ("netlist", juce::File (PHREAK_SOURCE_DIR).getChildFile (path).loadFileAsString());
    juce::Array<juce::var> k;
    for (const float v : knobs)
        k.add (v);
    o->setProperty ("knobs", k);
    return o;
}

std::vector<float> tone (int n)
{
    std::vector<float> x ((size_t) n);
    for (int i = 0; i < n; ++i)
        x[(size_t) i] = 0.2f * (float) std::sin (juce::MathConstants<double>::twoPi * 196.0 * i / rate);
    return x;
}

std::vector<float> run (RigEngine& e, const std::vector<float>& in, int block)
{
    std::vector<float> l (in.size()), r (in.size());
    for (size_t pos = 0; pos < in.size(); pos += (size_t) block)
        e.process (in.data() + pos, l.data() + pos, r.data() + pos, juce::jmin (block, (int) (in.size() - pos)));
    CHECK (l == r); // no cab, no stereo effects: both sides alike
    return l;
}

float peak (const std::vector<float>& x)
{
    float p = 0.0f;
    for (const float v : x)
    {
        REQUIRE (std::isfinite (v));
        p = std::max (p, std::abs (v));
    }
    return p;
}
} // namespace

TEST_CASE ("Rig: a pedal into an amp sounds as the browser's engine does", "[rig]")
{
    const auto in = tone (22050);
    RigEngine rig (rate, 64);
    const auto ampReply = rig.handle (load ("amp-load", "amps/brit-800.cir", { 0.5f, 0.5f, 0.5f, 0.5f }));
    CHECK (ampReply["error"].isVoid());
    CHECK (ampReply["devices"].size() > 0);
    const auto pedalReply = rig.handle (load ("pedal-load", "pedals/green-drive.cir", { 0.7f, 0.5f, 0.6f }));
    CHECK (pedalReply["error"].isVoid());
    rig.handle (message (R"({"type":"param","id":0,"value":3})"));
    rig.handle (message (R"({"type":"param","id":2,"value":-6})"));
    const auto out = run (rig, in, 64);

    // The same chain, set up by hand as engine/wasm/api.cpp does it.
    phreak::AmpChain chain;
    chain.prepare (rate, 64, 2);
    const auto read = [] (const char* p) { return juce::File (PHREAK_SOURCE_DIR).getChildFile (p).loadFileAsString().toStdString(); };
    std::string error;
    auto amp = std::make_unique<phreak::CircuitAmp>();
    REQUIRE (amp->load (read ("amps/brit-800.cir"), error));
    for (int i = 0; i < 4; ++i) amp->setControl (i, 0.5f);
    REQUIRE (amp->prepare (rate, 64, error));
    chain.setCircuitAmp (std::move (amp));
    auto pedal = std::make_unique<phreak::Pedal>();
    REQUIRE (pedal->load (read ("pedals/green-drive.cir"), error));
    pedal->setControl (0, 0.7f); pedal->setControl (1, 0.5f); pedal->setControl (2, 0.6f);
    REQUIRE (pedal->prepare (rate, 64, error));
    chain.setPedal (0, std::move (pedal));
    chain.setInputGainDb (3.0f);
    chain.setOutputGainDb (-6.0f);
    auto expected = in;
    for (size_t pos = 0; pos < in.size(); pos += 64)
    {
        const int n = juce::jmin (64, (int) (in.size() - pos));
        float r[64];
        float* ch[] = { expected.data() + pos, r };
        chain.processPreCab (ch, 1, n);
        std::copy (ch[0], ch[0] + n, r);
        chain.processPostCab (ch, 2, n);
    }
    CHECK (peak (out) > 0.01f);
    CHECK (out == expected);
}

TEST_CASE ("Rig: a bad netlist is reported and changes nothing", "[rig]")
{
    RigEngine rig (rate, 64);
    auto bad = message (R"({"type":"pedal-load","slot":0,"netlist":"R1 a b","knobs":[]})");
    CHECK (rig.handle (bad)["error"].toString().isNotEmpty());
    bad.getDynamicObject()->setProperty ("slot", 9);
    CHECK (rig.handle (bad)["error"].toString().isNotEmpty());
}

TEST_CASE ("Rig: meters, tuner tap and pedal moves", "[rig]")
{
    RigEngine rig (rate, 64);
    rig.handle (load ("pedal-load", "pedals/green-drive.cir", { 0.5f, 0.5f, 0.5f }, 0));
    rig.handle (load ("pedal-load", "pedals/round-fuzz.cir", { 0.5f, 0.5f }, 1));
    rig.handle (message (R"({"type":"tuner","on":true})"));
    const auto in = tone (8192);
    run (rig, in, 64);
    rig.poll(); // from before the tap filled
    run (rig, in, 64);
    const auto before = rig.poll();
    CHECK ((double) before["inputPeak"] == Catch::Approx (0.2).margin (0.001));
    CHECK (RigEngine::decode (before["dry"].toString()).size() == 4096);
    CHECK (rig.poll().isVoid()); // nothing new yet

    rig.handle (message (R"({"type":"pedal-move","from":0,"to":1})"));
    run (rig, in, 64);
    const auto after = rig.poll();
    CHECK (after["pedalActivity"][0].size() == before["pedalActivity"][1].size());
    CHECK (after["pedalActivity"][1].size() == before["pedalActivity"][0].size());

    rig.handle (message (R"({"type":"pedal-unload","slot":0})"));
    peak (run (rig, in, 64));
}

TEST_CASE ("Rig: the demo guitar takes the input's place and gives it back", "[rig]")
{
    const std::vector<float> samples (100, 0.1f);
    auto play = message (R"({"type":"sample"})");
    play.getDynamicObject()->setProperty ("data", RigEngine::encode (samples.data(), 100));
    const std::vector<float> silence (4410, 0.0f);

    RigEngine rig (rate, 64);
    CHECK (peak (run (rig, silence, 64)) < 1e-4f);
    rig.handle (play);
    run (rig, silence, 64);
    rig.poll();
    run (rig, silence, 64);
    CHECK ((double) rig.poll()["inputPeak"] == Catch::Approx (0.1));
    rig.handle (message (R"({"type":"sample"})"));
    run (rig, silence, 64);
    rig.poll();
    run (rig, silence, 64);
    CHECK ((double) rig.poll()["inputPeak"] == Catch::Approx (0.0));
}
