#include "LatencyPanel.h"

#if JucePlugin_Build_Standalone
 #include <juce_audio_plugin_client/Standalone/juce_StandaloneFilterWindow.h>
#endif

namespace
{
    constexpr juce::uint32 settleMs = 700;   // device restart + input unmute
    constexpr juce::uint32 timeoutMs = 6000; // a run takes 2.4 s

    juce::File logFile()
    {
        return juce::File::getSpecialLocation (juce::File::userHomeDirectory)
            .getChildFile ("Library/Logs/PhreakGuitar-latency.txt");
    }

   #if JucePlugin_Build_Standalone
    juce::StandalonePluginHolder* holder() { return juce::StandalonePluginHolder::getInstance(); }
    juce::AudioDeviceManager* devices()    { return holder() != nullptr ? &holder()->deviceManager : nullptr; }
    void setInputMuted (bool muted)        { if (auto* h = holder()) h->getMuteInputValue().setValue (muted); }
   #else
    juce::AudioDeviceManager* devices()    { return nullptr; }
    void setInputMuted (bool)              {}
   #endif
}

bool LatencyPanel::isAvailable() { return devices() != nullptr; }

LatencyPanel::LatencyPanel (PhreakGuitarProcessor& p) : processorRef (p)
{
    addAndMakeVisible (button);
    button.onClick = [this] { start(); };

    addAndMakeVisible (report);
    report.setMultiLine (true);
    report.setReadOnly (true);
    report.setFont (juce::FontOptions (13.0f));
    report.setText ("Cable from the interface's output to input 1, speakers and headphones off or unplugged. "
                    "In Options, pick the interface for both input and output. "
                    "Plays clicks for about 10 seconds.");
}

LatencyPanel::~LatencyPanel()
{
    stopTimer();
    if (step != Step::idle)
    {
        setInputMuted (true);
        if (auto* dm = devices())
            dm->setAudioDeviceSetup (originalSetup, false);
        processorRef.setLoopbackMode (false);
    }
}

void LatencyPanel::resized()
{
    auto area = getLocalBounds();
    button.setBounds (area.removeFromLeft (130).removeFromTop (28));
    area.removeFromLeft (10);
    report.setBounds (area);
}

void LatencyPanel::addLine (const juce::String& line)
{
    report.moveCaretToEnd();
    report.insertTextAtCaret (line + "\n");
    logFile().appendText (line + "\n");
}

void LatencyPanel::start()
{
    auto* dm = devices();
    auto* device = dm != nullptr ? dm->getCurrentAudioDevice() : nullptr;
    report.clear();
    if (device == nullptr)
    {
        report.setText ("No audio device is open. Pick one in Options.");
        return;
    }

    originalSetup = dm->getAudioDeviceSetup();
    addLine (juce::Time::getCurrentTime().toString (true, true) + "  in: "
             + originalSetup.inputDeviceName + "  out: " + originalSetup.outputDeviceName);
    if (originalSetup.inputDeviceName != originalSetup.outputDeviceName)
        addLine ("Note: input and output are different devices, which adds latency.");

    sizesLeft.clear();
    for (const int size : { 32, 64, 128 })
        if (device->getAvailableBufferSizes().contains (size))
            sizesLeft.push_back (size);
    if (sizesLeft.empty())
        sizesLeft.push_back (device->getCurrentBufferSizeSamples());

    button.setEnabled (false);
    processorRef.setLoopbackMode (true); // silence before the input opens
    setInputMuted (false);
    startTimer (50);
    nextSize();
}

void LatencyPanel::nextSize()
{
    auto setup = originalSetup;
    setup.bufferSize = sizesLeft.front();
    const auto error = devices()->setAudioDeviceSetup (setup, false);
    if (error.isNotEmpty())
        addLine (juce::String (setup.bufferSize) + " samples: " + error);

    step = Step::settling;
    stepStarted = juce::Time::getMillisecondCounter();
}

void LatencyPanel::timerCallback()
{
    const auto elapsed = juce::Time::getMillisecondCounter() - stepStarted;

    if (step == Step::settling && elapsed >= settleMs)
    {
        processorRef.loopback.request();
        step = Step::measuring;
        stepStarted = juce::Time::getMillisecondCounter();
    }
    else if (step == Step::measuring && (processorRef.loopback.isFinished() || elapsed > timeoutMs))
    {
        finishSize();
        sizesLeft.erase (sizesLeft.begin());
        if (! sizesLeft.empty())
            nextSize();
        else
            finish();
    }
    else if (step == Step::restoring && elapsed >= settleMs)
    {
        // The input is muted by now: safe to let the amp through again.
        stopTimer();
        processorRef.setLoopbackMode (false);
        step = Step::idle;
        button.setEnabled (true);
    }
}

void LatencyPanel::finishSize()
{
    auto* device = devices()->getCurrentAudioDevice();
    const auto& test = processorRef.loopback;
    if (device == nullptr || ! test.isFinished())
    {
        addLine (juce::String (sizesLeft.front()) + " samples: the audio device stopped");
        return;
    }

    // What the device really runs at, in case it refused the request.
    const double rate = device->getCurrentSampleRate();
    const auto label = juce::String (device->getCurrentBufferSizeSamples()) + " samples @ "
                     + juce::String (rate / 1000.0, 1) + " kHz: ";
    const auto ms = [rate] (int samples) { return juce::String (samples * 1000.0 / rate, 1) + " ms"; };

    const int delay = test.medianDelay();
    if (delay < 0)
    {
        addLine (label + (test.clicksFound() > 0 ? "only noise or hum came back (input peak "
                                              : "no clicks came back (input peak ")
                 + juce::String (juce::Decibels::gainToDecibels (test.inputPeak()), 1)
                 + " dBFS). Check the cable, the input gain and the devices in Options.");
        return;
    }

    const int amp = processorRef.getLatencySamples();
    addLine (label + ms (delay + amp) + " round trip (device " + ms (delay) + " + amp " + ms (amp)
             + ", " + juce::String (test.clicksFound()) + "/"
             + juce::String (phreak::LoopbackTest::numClicks) + " clicks)");
}

void LatencyPanel::finish()
{
    setInputMuted (true);
    devices()->setAudioDeviceSetup (originalSetup, false);
    addLine ("Done. The input is muted: take the cable out before you unmute it.");
    step = Step::restoring;
    stepStarted = juce::Time::getMillisecondCounter();
}
