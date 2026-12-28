#include "MicPermission.h"

#import <AVFoundation/AVFoundation.h>

void requestMicrophone (std::function<void (bool)> done)
{
    const auto status = [AVCaptureDevice authorizationStatusForMediaType: AVMediaTypeAudio];
    if (status != AVAuthorizationStatusNotDetermined)
    {
        done (status == AVAuthorizationStatusAuthorized);
        return;
    }
    [AVCaptureDevice requestAccessForMediaType: AVMediaTypeAudio
                             completionHandler: ^(BOOL granted) {
        dispatch_async (dispatch_get_main_queue(), ^{ done (granted); });
    }];
}
