#pragma once

#include "CabConvolver.h"
#include "LoopbackTest.h"
#include "amp/AmpChain.h"

namespace phreak
{

/**
    The whole rig for the desktop app: what the browser spreads over two
    AudioWorklets and a ConvolverNode, driven by the same messages
    (web/src/worklet/amp-processor.ts, AmpMessage) plus a few for the parts
    the browser does itself (cab, demo guitar, tuner).

    handle() and poll() belong to the message thread, process() to the
    audio thread. Circuits are built outside the lock, which is held only
    to swap them in, so loading one doesn't interrupt the sound.
*/
class RigEngine
{
public:
    RigEngine (double sampleRate, int maxBlock);

    /** One message from the page; returns its reply (void if it has none). */
    juce::var handle (const juce::var& message);

    /** Mono in (null: silence) -> stereo out, any n. */
    void process (const float* in, float* left, float* right, int n);

    /** The meters since the last call, or void if there's nothing new. */
    juce::var poll();

    /** While on, the rig is silent and `loopback` owns the audio. */
    void setLoopbackMode (bool on) { loopbackMode.store (on); }
    LoopbackTest loopback;

    double getSampleRate() const { return sampleRate; }

    static juce::String encode (const float* samples, int n);
    static std::vector<float> decode (const juce::String& base64);

private:
    void processBlock (const float* in, float* left, float* right, int n);
    void takeSnapshot();
    juce::var loadPedal (const juce::var& message);
    juce::var loadAmp (const juce::var& message);
    juce::var latency() const;

    const double sampleRate;
    const int maxBlock;

    juce::CriticalSection lock; // guards everything below against swaps
    AmpChain chain;
    CabConvolver cab;
    bool cabOn = false;
    std::vector<float> sample; // the demo guitar, looped in place of the input
    size_t samplePos = 0;
    int probeSlot = -1;
    juce::String probeNode;
    bool probeOk = false;

    std::atomic<bool> loopbackMode { false }, tunerOn { false };

    // The last few thousand dry samples, for the tuner.
    static constexpr int tapLength = 4096;
    std::vector<float> tap = std::vector<float> (tapLength, 0.0f);
    int tapPos = 0;

    // Meters: gathered here by the audio thread, handed over whole when
    // `ready`, and not touched again until poll() has read them.
    struct Snapshot
    {
        float inputPeak = 0, outputPeak = 0, limiterGain = 1, ampPower = 0, ampSupply = 0;
        int faults = 0;
        juce::int64 newtonFailures = 0;
        std::vector<float> pedals[AmpChain::numPedalSlots], amp;
        std::vector<float> probe = std::vector<float> (Pedal::probeLength, 0.0f);
        std::vector<float> dry = std::vector<float> (tapLength, 0.0f);
        int looperState = 0, looperLength = 0, looperPosition = 0;
        bool looperUndo = false, looperRedo = false, hasProbe = false, hasDry = false;
    } snapshot;
    std::atomic<bool> ready { false };
    int sinceSnapshot = 0;
    float inPeak = 0, outPeak = 0, minLimiter = 1;

    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (RigEngine)
};

} // namespace phreak
