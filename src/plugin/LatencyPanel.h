#pragma once

#include "PluginProcessor.h"

/**
    Standalone app only: measures the real round trip through the audio
    interface at several buffer sizes, with a cable from output to input.
    The rig is silent meanwhile, and the input is left muted afterwards so
    the cable can't feed back through the amp.
*/
class LatencyPanel : public juce::Component,
                     private juce::Timer
{
public:
    explicit LatencyPanel (PhreakGuitarProcessor&);
    ~LatencyPanel() override;

    /** False inside a DAW, where the host owns the audio device. */
    static bool isAvailable();

    void resized() override;

private:
    enum class Step { idle, settling, measuring, restoring };

    void timerCallback() override;
    void start();
    void nextSize();
    void finishSize();
    void finish();
    void addLine (const juce::String&);

    PhreakGuitarProcessor& processorRef;
    juce::TextButton button { "Measure latency" };
    juce::TextEditor report;

    Step step = Step::idle;
    juce::uint32 stepStarted = 0;
    std::vector<int> sizesLeft;
    juce::AudioDeviceManager::AudioDeviceSetup originalSetup;

    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (LatencyPanel)
};
