// Times whole rigs (pedals -> circuit amp -> cab -> limiter) block by block at
// the buffer sizes a desktop app would use. What matters is the slowest
// blocks against the time one buffer lasts, not the average.
//
//   bench [repo folder]      run it alone: other work skews the timings

#include "host/HostChain.h"

#include <chrono>
#include <cstdio>
#include <pthread.h>

namespace
{
constexpr double sampleRate = 44100.0;
constexpr int seconds = 4, passes = 2;

struct Rig
{
    const char* label;
    std::vector<const char*> pedals;
    const char* amp;
    bool maxed;
};

const std::vector<Rig> rigs {
    { "Clean: blackpanel-22", {}, "blackpanel-22", false },
    { "Vox-style: classa-30", {}, "classa-30", false },
    { "JCM800-style: brit-800", {}, "brit-800", false },
    { "SLO-style: hotrod-100", {}, "hotrod-100", false },
    { "green-drive > hotrod-100, maxed", { "green-drive" }, "hotrod-100", true },
    { "green-drive > brit-800", { "green-drive" }, "brit-800", false },
    { "ram-fuzz > brit-plexi", { "ram-fuzz" }, "brit-plexi", false },
    { "phaser + drive > brit-800", { "orange-phaser", "green-drive" }, "brit-800", false },
    { "ram-fuzz > brit-800, maxed", { "ram-fuzz" }, "brit-800", true },
    { "4 pedals > brit-800", { "green-drive", "gold-horse", "round-fuzz", "ram-fuzz" }, "brit-800", false },
    { "4 pedals > classa-30, maxed", { "green-drive", "gold-horse", "round-fuzz", "ram-fuzz" }, "classa-30", true },
};

// Hard-strummed six-string chords, four a second, peaking near full scale.
std::vector<float> makeGuitar()
{
    std::vector<float> x ((size_t) (sampleRate * seconds));
    juce::Random noise (1);
    const double notes[] = { 82.4, 123.5, 164.8, 207.7, 246.9, 329.6 };
    for (size_t i = 0; i < x.size(); ++i)
    {
        const double t = (double) i / sampleRate, since = std::fmod (t, 0.25);
        double v = 0.0;
        for (const double f : notes)
            for (int h = 1; h <= 8; ++h)
                v += std::sin (juce::MathConstants<double>::twoPi * f * h * t) / h * std::exp (-since * (3.0 + 2.0 * h));
        v += (noise.nextDouble() - 0.5) * 2.0 * std::exp (-since * 300.0); // the pick
        x[i] = (float) juce::jlimit (-1.0, 1.0, v * 0.2);
    }
    return x;
}

std::string readFile (const juce::File& f)
{
    if (! f.existsAsFile())
    {
        std::fprintf (stderr, "no such file: %s\n", f.getFullPathName().toRawUTF8());
        std::exit (1);
    }
    return f.loadFileAsString().toStdString();
}

template <typename Circuit>
std::unique_ptr<Circuit> make (const juce::File& file, bool maxed, int block)
{
    auto c = std::make_unique<Circuit>();
    std::string error;
    if (! c->load (readFile (file), error))
    {
        std::fprintf (stderr, "%s: %s\n", file.getFileName().toRawUTF8(), error.c_str());
        std::exit (1);
    }
    if (maxed)
        for (int i = 0; i < c->getNumControls(); ++i)
            c->setControl (i, 1.0f);
    if (! c->prepare (sampleRate, block, error))
    {
        std::fprintf (stderr, "%s: %s\n", file.getFileName().toRawUTF8(), error.c_str());
        std::exit (1);
    }
    return c;
}

// Block times in ms. The minimum over passes drops interruptions by the rest
// of the system and keeps what the circuits themselves cost.
std::vector<double> timeRig (const Rig& rig, const juce::File& repo, const std::vector<float>& guitar, int block)
{
    std::vector<double> best (guitar.size() / (size_t) block, 1e9);
    for (int pass = 0; pass < passes; ++pass)
    {
        phreak::HostChain chain;
        chain.prepare (sampleRate, block, 2);
        chain.loadBuiltInIR (0);
        juce::Thread::sleep (150); // the IR loads in the background
        chain.amp.setCircuitAmp (make<phreak::CircuitAmp> (
            repo.getChildFile ("amps").getChildFile (juce::String (rig.amp) + ".cir"), rig.maxed, block));
        for (size_t p = 0; p < rig.pedals.size(); ++p)
            chain.amp.setPedal ((int) p, make<phreak::Pedal> (
                repo.getChildFile ("pedals").getChildFile (juce::String (rig.pedals[p]) + ".cir"), rig.maxed, block));

        juce::ScopedNoDenormals noDenormals;
        juce::AudioBuffer<float> buffer (2, block);
        for (size_t b = 0; b < best.size(); ++b)
        {
            for (int ch = 0; ch < 2; ++ch)
                buffer.copyFrom (ch, 0, guitar.data() + b * (size_t) block, block);
            const auto start = std::chrono::steady_clock::now();
            chain.process (buffer);
            const std::chrono::duration<double, std::milli> took = std::chrono::steady_clock::now() - start;
            best[b] = std::min (best[b], took.count());
        }
    }
    best.erase (best.begin(), best.begin() + (long) (best.size() / 10)); // settling
    std::sort (best.begin(), best.end());
    return best;
}
} // namespace

int main (int argc, char* argv[])
{
    pthread_set_qos_class_self_np (QOS_CLASS_USER_INTERACTIVE, 0); // the fast cores
    const auto cwd = juce::File::getCurrentWorkingDirectory();
    const auto repo = argc > 1 ? cwd.getChildFile (argv[1]) : cwd;
    const auto guitar = makeGuitar();

    std::printf ("%% of the buffer's time used: average / 99.9%% of blocks under / worst (blocks over)\n");
    std::printf ("%-30s", "");
    for (const int block : { 32, 64, 128 })
        std::printf ("  %4d (%.2f ms)          ", block, block * 1000.0 / sampleRate);
    std::printf ("\n");

    for (const auto& rig : rigs)
    {
        std::printf ("%-30s", rig.label);
        for (const int block : { 32, 64, 128 })
        {
            const auto times = timeRig (rig, repo, guitar, block);
            const double deadline = block * 1000.0 / sampleRate;
            double sum = 0.0;
            for (const double t : times)
                sum += t;
            const auto over = std::count_if (times.begin(), times.end(), [deadline] (double t) { return t > deadline; });
            std::printf ("  %4.0f /%4.0f /%4.0f (%4d)   ", 100.0 * sum / (double) times.size() / deadline,
                         100.0 * times[(size_t) ((double) times.size() * 0.999)] / deadline,
                         100.0 * times.back() / deadline, (int) over);
        }
        std::printf ("\n");
        std::fflush (stdout);
    }
    return 0;
}
