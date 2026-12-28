#pragma once

#include <algorithm>
#include <array>
#include <atomic>
#include <cmath>
#include <cstdlib>

namespace phreak
{

/**
    Round-trip latency measurement, the same method as the web build's
    loopback-processor.ts so the two numbers compare directly: emit a train
    of clicks and find each one in the input (interface output patched to
    its input with a cable). Both happen in the same audio callback, so the
    offset is exactly the device round trip.

    One thread asks (request / isFinished / results), the audio thread does
    everything else. Results are only valid once isFinished() is true.
*/
class LoopbackTest
{
public:
    static constexpr int numClicks = 8;
    static constexpr float clickLevel = 0.25f; // -12 dBFS
    static constexpr float minDetect = 0.01f;  // -40 dBFS: quieter means no cable

    /** Call while audio is stopped. Abandons a run in progress. */
    void prepare (double sampleRate)
    {
        spacing = std::max (1, (int) std::lround (sampleRate * 0.3));
        running = false;
    }

    // -- Asking thread --------------------------------------------------------
    void request()           { requested.fetch_add (1, std::memory_order_release); }
    bool isFinished() const  { return finished.load (std::memory_order_acquire) == requested.load(); }

    /** Median delay in samples, or -1 if fewer than half the clicks came
        back or they disagree: a cable gives the same delay every time, hum
        on an open input gives a random one. */
    int medianDelay() const
    {
        if (numFound < numClicks / 2)
            return -1;
        auto sorted = delays;
        std::sort (sorted.begin(), sorted.begin() + numFound);
        const int median = sorted[(size_t) (numFound / 2)];
        const auto agreeing = std::count_if (sorted.begin(), sorted.begin() + numFound,
                                             [median] (int d) { return std::abs (d - median) <= 2; });
        return agreeing > numClicks / 2 ? median : -1;
    }

    int clicksFound() const  { return numFound; }
    float inputPeak() const  { return peak; }

    // -- Audio thread ---------------------------------------------------------
    /** Listens to every input channel and overwrites the outputs with clicks
        (or silence when no run is active). Channels may be shared in/out.
        Left only: the same click on both sides of a headphone output cancels
        itself through a TRS cable into a balanced input. */
    void process (float* const* channels, int numIn, int numOut, int numSamples)
    {
        const int wanted = requested.load (std::memory_order_acquire);
        if (wanted != current)
        {
            current = wanted;
            running = true;
            offset = click = numFound = 0;
            peak = bestLevel = 0.0f;
        }

        for (int i = 0; i < numSamples; ++i)
        {
            float level = 0.0f;
            for (int ch = 0; ch < numIn; ++ch)
                level = std::max (level, std::abs (channels[ch][i]));

            const float out = running && offset == 0 ? clickLevel : 0.0f;
            for (int ch = 0; ch < numOut; ++ch)
                channels[ch][i] = ch == 0 ? out : 0.0f;

            if (running)
                listen (level);
        }
    }

private:
    void listen (float level)
    {
        peak = std::max (peak, level);
        if (level > bestLevel)
        {
            bestLevel = level;
            bestOffset = offset;
        }

        if (++offset < spacing)
            return;

        if (bestLevel >= minDetect)
            delays[(size_t) numFound++] = bestOffset;
        offset = 0;
        bestLevel = 0.0f;

        if (++click == numClicks)
        {
            running = false;
            finished.store (current, std::memory_order_release);
        }
    }

    std::atomic<int> requested { 0 }, finished { 0 };

    int spacing = 14400; // samples per click
    int current = 0, offset = 0, click = 0, bestOffset = 0, numFound = 0;
    bool running = false;
    float bestLevel = 0.0f, peak = 0.0f;
    std::array<int, numClicks> delays {};
};

} // namespace phreak
