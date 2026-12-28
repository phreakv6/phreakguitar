#pragma once

#include <functional>

/** Asks macOS for the microphone (any audio input counts as one) and calls
    back on the message thread; at once if already answered. */
void requestMicrophone (std::function<void (bool granted)> done);
