//! Reading a text aloud with the device's own voice (`ga/speech`,
//! docs/english-development-plan.md E10.2): the texts of a child learning to
//! read, which have no recordings, are read by the system's speech
//! synthesis, a paragraph at a time, as the web reads them with the
//! browser's.
//! - On iOS and macOS, `AVSpeechSynthesizer` with the system's voice of the
//!   text's language; on iOS in the playback category, so that the silent
//!   switch does not mute it.
//! - On Android, `TextToSpeech` with the default engine, set to the text's
//!   language.
//!
//! The script queues the paragraphs with [`Speaker::say`] and polls
//! [`Speaker::speaking`] to learn when the reading ends.

#[cfg(target_os = "android")]
mod android;
#[cfg(target_os = "android")]
use android as platform;
#[cfg(any(target_os = "ios", target_os = "macos"))]
mod apple;
#[cfg(any(target_os = "ios", target_os = "macos"))]
use apple as platform;

use nsh_core::prelude::*;

/// The device's own voice, reading one text at a time.
#[module]
pub struct Speaker;

#[module]
impl Speaker {
    /// Whether this device can read a text aloud here.
    pub fn available() -> bool {
        #[cfg(any(target_os = "ios", target_os = "macos", target_os = "android"))]
        return platform::available();
        #[cfg(not(any(target_os = "ios", target_os = "macos", target_os = "android")))]
        false
    }

    /// Reads a paragraph aloud after what was queued, in a language such as
    /// `en-US` or `zh-CN`, at a rate where 1 is the voice's usual; throws the
    /// reason when the device cannot.
    pub async fn say(text: String, lang: String, rate: f64) -> Result<(), JsError> {
        #[cfg(any(target_os = "ios", target_os = "macos", target_os = "android"))]
        return platform::say(text, lang, rate).await.map_err(JsError::Error);
        #[cfg(not(any(target_os = "ios", target_os = "macos", target_os = "android")))]
        {
            let _ = (text, lang, rate);
            Err(JsError::Error("unavailable".into()))
        }
    }

    /// Whether the voice is reading what was queued.
    pub fn speaking() -> bool {
        #[cfg(any(target_os = "ios", target_os = "macos", target_os = "android"))]
        return platform::speaking();
        #[cfg(not(any(target_os = "ios", target_os = "macos", target_os = "android")))]
        false
    }

    /// Stops reading at once and forgets what was queued.
    pub fn stop() {
        #[cfg(any(target_os = "ios", target_os = "macos", target_os = "android"))]
        platform::stop();
    }
}

#[native_module("ga/speech")]
fn native(registry: &mut Registry) {
    registry.module::<Speaker>();
}
