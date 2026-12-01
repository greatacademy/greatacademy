//! The device's voice on Android: one `TextToSpeech` of the default engine,
//! through JNI. It is made the first time a text is read and binds to the
//! engine's service on its own; until it is bound it lists no voices, so a
//! text waits up to [`READY`] for that.

use std::{sync::Mutex, thread, time::Duration};

use nsh::jni::{
    JNIEnv,
    objects::{GlobalRef, JObject, JValue},
};
use nsh_core::prelude::blocking;

/// How long the engine may take to bind.
const READY: Duration = Duration::from_secs(5);
/// `TextToSpeech.QUEUE_ADD`, `TextToSpeech.ERROR`.
const QUEUE_ADD: i32 = 1;
const ERROR: i32 = -1;
/// `TextToSpeech.LANG_MISSING_DATA`, `LANG_NOT_SUPPORTED`.
const LANG_MISSING: i32 = -1;
const LANG_UNSUPPORTED: i32 = -2;
/// The pause after each paragraph, in milliseconds.
const PAUSE_MS: i64 = 300;

static ENGINE: Mutex<Option<GlobalRef>> = Mutex::new(None);

/// Runs `f` with this thread's JNI env, clearing a Java exception it left.
fn with_env<R>(f: impl FnOnce(&mut JNIEnv<'_>) -> Result<R, String>) -> Result<R, String> {
    nsh::with_env(|env| {
        let out = f(env);
        if env.exception_check().unwrap_or(false) {
            let _ = env.exception_describe();
            let _ = env.exception_clear();
        }
        Ok(out)
    })
    .map_err(jni)?
}

/// jni turns a JNI error into the message the speech module reports.
fn jni(e: nsh::jni::errors::Error) -> String {
    e.to_string()
}

pub(crate) fn available() -> bool {
    true
}

/// engine is the `TextToSpeech`, made the first time.
fn engine(env: &mut JNIEnv<'_>) -> Result<GlobalRef, String> {
    let mut held = ENGINE.lock().unwrap_or_else(|e| e.into_inner());
    if let Some(engine) = held.as_ref() {
        return Ok(engine.clone());
    }
    let app = env
        .call_static_method("android/app/ActivityThread", "currentApplication", "()Landroid/app/Application;", &[])
        .and_then(|v| v.l())
        .map_err(jni)?;
    if app.is_null() {
        return Err("no application".into());
    }
    let made = env
        .new_object(
            "android/speech/tts/TextToSpeech",
            "(Landroid/content/Context;Landroid/speech/tts/TextToSpeech$OnInitListener;)V",
            &[JValue::Object(&app), JValue::Object(&JObject::null())],
        )
        .map_err(jni)?;
    let engine = env.new_global_ref(made).map_err(jni)?;
    *held = Some(engine.clone());
    Ok(engine)
}

/// bound is whether the engine's service is bound: it lists voices then.
fn bound(env: &mut JNIEnv<'_>, engine: &GlobalRef) -> Result<bool, String> {
    let voices = env.call_method(engine, "getVoices", "()Ljava/util/Set;", &[]).and_then(|v| v.l()).map_err(jni)?;
    Ok(!voices.is_null())
}

pub(crate) async fn say(text: String, lang: String, rate: f64) -> Result<(), String> {
    blocking(move || {
        let engine = with_env(engine)?;
        let mut waited = Duration::ZERO;
        while !with_env(|env| bound(env, &engine))? {
            if waited >= READY {
                return Err("the voice did not start".into());
            }
            thread::sleep(Duration::from_millis(100));
            waited += Duration::from_millis(100);
        }
        with_env(|env| {
            let tag = env.new_string(&lang).map_err(jni)?;
            let locale = env
                .call_static_method("java/util/Locale", "forLanguageTag", "(Ljava/lang/String;)Ljava/util/Locale;", &[
                    JValue::Object(&tag),
                ])
                .and_then(|v| v.l())
                .map_err(jni)?;
            let set = env
                .call_method(&engine, "setLanguage", "(Ljava/util/Locale;)I", &[JValue::Object(&locale)])
                .and_then(|v| v.i())
                .map_err(jni)?;
            if set == LANG_MISSING || set == LANG_UNSUPPORTED {
                return Err(format!("no voice for {lang}"));
            }
            env.call_method(&engine, "setSpeechRate", "(F)I", &[JValue::Float(rate as f32)]).map_err(jni)?;
            let string = env.new_string(&text).map_err(jni)?;
            let id = env.new_string("ga").map_err(jni)?;
            let queued = env
                .call_method(
                    &engine,
                    "speak",
                    "(Ljava/lang/CharSequence;ILandroid/os/Bundle;Ljava/lang/String;)I",
                    &[JValue::Object(&string), JValue::Int(QUEUE_ADD), JValue::Object(&JObject::null()), JValue::Object(&id)],
                )
                .and_then(|v| v.i())
                .map_err(jni)?;
            if queued == ERROR {
                return Err("the voice refused the text".into());
            }
            env.call_method(&engine, "playSilentUtterance", "(JILjava/lang/String;)I", &[
                JValue::Long(PAUSE_MS),
                JValue::Int(QUEUE_ADD),
                JValue::Object(&id),
            ])
            .map_err(jni)?;
            Ok(())
        })
    })
    .await
    .map_err(|e| e.to_string())?
}

pub(crate) fn speaking() -> bool {
    let Some(engine) = ENGINE.lock().unwrap_or_else(|e| e.into_inner()).clone() else { return false };
    with_env(|env| env.call_method(&engine, "isSpeaking", "()Z", &[]).and_then(|v| v.z()).map_err(jni)).unwrap_or_else(|e| {
        log::warn!("speech: {e}");
        false
    })
}

pub(crate) fn stop() {
    let Some(engine) = ENGINE.lock().unwrap_or_else(|e| e.into_inner()).clone() else { return };
    if let Err(e) = with_env(|env| env.call_method(&engine, "stop", "()I", &[]).map(|_| ()).map_err(jni)) {
        log::warn!("speech: {e}");
    }
}
