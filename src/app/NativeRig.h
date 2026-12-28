#pragma once

#include "host/RigEngine.h"

#include <juce_audio_devices/juce_audio_devices.h>

/**
    The audio side of the desktop app: opens the interface and runs the rig
    on it, as the page asks (web/src/nativerig.ts). Message thread only,
    except the audio callbacks.
*/
class NativeRig : private juce::AudioIODeviceCallback,
                  private juce::AudioIODeviceType::Listener,
                  private juce::Timer
{
public:
    using Reply = std::function<void (juce::var)>;

    /** `emit` sends an event to the page: { type, ... }. */
    explicit NativeRig (std::function<void (juce::var)> emit);
    ~NativeRig() override;

    /** Every request gets exactly one reply; { failed: "why" } on failure. */
    void handle (const juce::var& message, Reply reply);
    void stop();

private:
    juce::var listDevices() const;
    void start (const juce::var& options, Reply reply);
    juce::var open (const juce::var& options);
    juce::var status() const;
    void finishLoopback();

    void audioDeviceIOCallbackWithContext (const float* const* in, int numIn, float* const* out, int numOut,
                                           int n, const juce::AudioIODeviceCallbackContext&) override;
    void audioDeviceAboutToStart (juce::AudioIODevice*) override;
    void audioDeviceStopped() override {}
    void audioDeviceError (const juce::String& message) override;
    void audioDeviceListChanged() override;
    void timerCallback() override;

    std::function<void (juce::var)> emit;
    std::unique_ptr<juce::AudioIODeviceType> type;
    std::unique_ptr<phreak::RigEngine> engine; // outlives the device's callbacks
    std::unique_ptr<juce::AudioIODevice> device;
    juce::String inputName, outputName;
    std::vector<float> spare; // the right side, when the device has only one
    std::atomic<int> inputChannel { 0 };
    std::atomic<bool> rateChanged { false };
    int startRequest = 0;

    Reply loopbackReply;
    juce::uint32 loopbackStarted = 0;

    JUCE_DECLARE_WEAK_REFERENCEABLE (NativeRig)
    JUCE_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR (NativeRig)
};
