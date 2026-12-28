#include <catch2/catch_test_macros.hpp>

#include "../src/host/LoopbackTest.h"

#include <vector>

using phreak::LoopbackTest;

namespace
{
    // Runs the test through a simulated cable: input 0 hears the output
    // `delay` samples late, input 1 is silent.
    void runCable (LoopbackTest& t, int delay, float gain, int blockSize, double seconds = 2.6)
    {
        const int total = (int) (44100 * seconds);
        std::vector<float> line ((size_t) (total + delay + blockSize), 0.0f);
        std::vector<float> a ((size_t) blockSize), b ((size_t) blockSize);
        float* ch[] = { a.data(), b.data() };

        for (int pos = 0; pos < total; pos += blockSize)
        {
            for (int i = 0; i < blockSize; ++i)
            {
                a[(size_t) i] = line[(size_t) (pos + i)] * gain;
                b[(size_t) i] = 0.0f;
            }
            t.process (ch, 2, 2, blockSize);
            for (int i = 0; i < blockSize; ++i)
                line[(size_t) (pos + i + delay)] = a[(size_t) i];
        }
    }
}

TEST_CASE ("Loopback test finds the round trip at any buffer size", "[loopback]")
{
    for (const int block : { 32, 64, 128, 441 })
    {
        const int delay = 2 * block + 77; // a device can't be faster than its buffers
        LoopbackTest t;
        t.prepare (44100.0);
        t.request();
        REQUIRE_FALSE (t.isFinished());
        runCable (t, delay, 0.5f, block);
        REQUIRE (t.isFinished());
        CHECK (t.clicksFound() == LoopbackTest::numClicks);
        CHECK (t.medianDelay() == delay);
    }
}

TEST_CASE ("Loopback test reports a missing cable", "[loopback]")
{
    LoopbackTest t;
    t.prepare (44100.0);
    t.request();
    runCable (t, 300, 0.001f, 64);
    REQUIRE (t.isFinished());
    CHECK (t.medianDelay() == -1);
}

TEST_CASE ("Loopback test runs again after a restart", "[loopback]")
{
    LoopbackTest t;
    t.prepare (44100.0);
    t.request();
    runCable (t, 300, 0.5f, 64, 1.0); // cut short by a device change
    t.prepare (44100.0);
    CHECK_FALSE (t.isFinished());
    t.request();
    runCable (t, 500, 0.5f, 64);
    REQUIRE (t.isFinished());
    CHECK (t.medianDelay() == 500);
}

TEST_CASE ("Loopback test does not mistake hum for clicks", "[loopback]")
{
    LoopbackTest t;
    t.prepare (44100.0);
    t.request();
    std::vector<float> a (64);
    float* ch[] = { a.data() };
    for (int pos = 0; pos < 44100 * 26 / 10; pos += 64)
    {
        for (int i = 0; i < 64; ++i)
            a[(size_t) i] = 0.1f * (float) std::sin (2.0 * 3.14159265 * 50.3 * (pos + i) / 44100.0);
        t.process (ch, 1, 1, 64);
    }
    REQUIRE (t.isFinished());
    CHECK (t.clicksFound() == LoopbackTest::numClicks);
    CHECK (t.medianDelay() == -1);
}
