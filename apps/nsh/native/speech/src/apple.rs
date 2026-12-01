//! The device's voice on iOS and macOS: one `AVSpeechSynthesizer`,
//! messaged dynamically as `ga/voice` does with AVFoundation, which is
//! loaded the first time it is needed.

use std::{
    ffi::CStr,
    sync::{Mutex, OnceLock},
};

use objc2::{
    msg_send,
    rc::Retained,
    runtime::{AnyClass, AnyObject},
};
use objc2_foundation::NSString;

/// `AVSpeechUtteranceDefaultSpeechRate`, the voice's usual rate.
const DEFAULT_RATE: f32 = 0.5;
/// `AVSpeechBoundaryImmediate`.
const IMMEDIATE: isize = 0;
/// The pause after each paragraph, in seconds.
const PAUSE: f64 = 0.3;

/// The synthesizer, made the first time a text is read.
struct Synthesizer(Retained<AnyObject>);

// SAFETY: AVSpeechSynthesizer may be messaged from any thread; it is only
// messaged under the lock.
unsafe impl Send for Synthesizer {}

static SYNTHESIZER: Mutex<Option<Synthesizer>> = Mutex::new(None);

fn loaded() -> bool {
    static LOADED: OnceLock<bool> = OnceLock::new();
    *LOADED.get_or_init(|| {
        let framework: &CStr = c"/System/Library/Frameworks/AVFoundation.framework/AVFoundation";
        // SAFETY: loads a system framework; the handle is never closed.
        !unsafe { libc::dlopen(framework.as_ptr(), libc::RTLD_LAZY) }.is_null()
    })
}

fn class(name: &CStr) -> Result<&'static AnyClass, String> {
    AnyClass::get(name).ok_or_else(|| format!("no {}", name.to_string_lossy()))
}

pub(crate) fn available() -> bool {
    loaded() && AnyClass::get(c"AVSpeechSynthesizer").is_some()
}

/// Puts the audio session in the playback category, so that the voice is
/// heard with the silent switch on, unless it already plays or records.
#[cfg(target_os = "ios")]
fn play_back() -> Result<(), String> {
    let cls = class(c"AVAudioSession")?;
    // SAFETY: AVAudioSession's documented API.
    unsafe {
        let audio: Retained<AnyObject> = msg_send![cls, sharedInstance];
        let category: Retained<NSString> = msg_send![&audio, category];
        let now = category.to_string();
        if now != "AVAudioSessionCategoryPlayback" && now != "AVAudioSessionCategoryPlayAndRecord" {
            let playback = NSString::from_str("AVAudioSessionCategoryPlayback");
            let mut error: *mut AnyObject = std::ptr::null_mut();
            let _: bool = msg_send![&audio, setCategory: &*playback, error: &mut error];
        }
        let mut error: *mut AnyObject = std::ptr::null_mut();
        let _: bool = msg_send![&audio, setActive: true, error: &mut error];
    }
    Ok(())
}

pub(crate) async fn say(text: String, lang: String, rate: f64) -> Result<(), String> {
    if !available() {
        return Err("unavailable".into());
    }
    #[cfg(target_os = "ios")]
    play_back()?;
    let mut held = SYNTHESIZER.lock().unwrap_or_else(|e| e.into_inner());
    if held.is_none() {
        // SAFETY: AVSpeechSynthesizer's documented initializer.
        let made: Retained<AnyObject> = unsafe { msg_send![class(c"AVSpeechSynthesizer")?, new] };
        *held = Some(Synthesizer(made));
    }
    let Some(Synthesizer(synthesizer)) = held.as_ref() else { return Err("no synthesizer".into()) };
    // SAFETY: AVSpeechUtterance's and AVSpeechSynthesisVoice's documented
    // API; a voice the system lacks is nil, which leaves the default voice.
    unsafe {
        let string = NSString::from_str(&text);
        let utterance: Retained<AnyObject> =
            msg_send![class(c"AVSpeechUtterance")?, speechUtteranceWithString: &*string];
        let language = NSString::from_str(&lang);
        let voice: Option<Retained<AnyObject>> =
            msg_send![class(c"AVSpeechSynthesisVoice")?, voiceWithLanguage: &*language];
        if let Some(voice) = voice {
            let _: () = msg_send![&utterance, setVoice: &*voice];
        }
        let _: () = msg_send![&utterance, setRate: DEFAULT_RATE * rate as f32];
        let _: () = msg_send![&utterance, setPostUtteranceDelay: PAUSE];
        let _: () = msg_send![&**synthesizer, speakUtterance: &*utterance];
    }
    Ok(())
}

pub(crate) fn speaking() -> bool {
    let held = SYNTHESIZER.lock().unwrap_or_else(|e| e.into_inner());
    // SAFETY: AVSpeechSynthesizer's documented property.
    held.as_ref().is_some_and(|Synthesizer(s)| unsafe { msg_send![&**s, isSpeaking] })
}

pub(crate) fn stop() {
    let held = SYNTHESIZER.lock().unwrap_or_else(|e| e.into_inner());
    if let Some(Synthesizer(s)) = held.as_ref() {
        // SAFETY: AVSpeechSynthesizer's documented method.
        let _: bool = unsafe { msg_send![&**s, stopSpeakingAtBoundary: IMMEDIATE] };
    }
}
