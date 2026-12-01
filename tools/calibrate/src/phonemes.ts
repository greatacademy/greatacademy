// The phoneme recognizer of the check of E4.6's set: wav2vec2 fine-tuned on espeak phonemes, run on the CPU with ONNX,
// independent of every route the set calibrates. The model, 1.2 GB, is fetched from Hugging Face the first time and
// kept in ~/.cache/greatacademy/models.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

import { ctcPhonemes } from "./sound-check.ts";

/** PHONEME_MODEL is the recognizer: facebook/wav2vec2-lv-60-espeak-cv-ft in ONNX, whose fp32 weights hear as the original. */
export const PHONEME_MODEL = "onnx-community/wav2vec2-lv-60-espeak-cv-ft-ONNX";

/** phonemeHearer loads the recognizer and gives a function that writes the phonemes of 16 kHz samples in IPA. */
export async function phonemeHearer(cacheDir = join(homedir(), ".cache", "greatacademy", "models")) {
  const { AutoModelForCTC, AutoProcessor, env } = await import("@huggingface/transformers");
  env.cacheDir = cacheDir;
  // The model's repository has no tokenizer, only the vocabulary of its outputs.
  const vocabFile = join(cacheDir, PHONEME_MODEL, "vocab.json");
  if (!existsSync(vocabFile)) {
    const res = await fetch(`https://huggingface.co/${PHONEME_MODEL}/resolve/main/vocab.json`);
    if (!res.ok) throw new Error(`the vocabulary of ${PHONEME_MODEL}: ${res.status}`);
    mkdirSync(join(cacheDir, PHONEME_MODEL), { recursive: true });
    writeFileSync(vocabFile, await res.text());
  }
  const vocab = JSON.parse(readFileSync(vocabFile, "utf8")) as Record<string, number>;
  const processor = await AutoProcessor.from_pretrained(PHONEME_MODEL);
  const model = await AutoModelForCTC.from_pretrained(PHONEME_MODEL, { dtype: "fp32" });
  return async (samples: Int16Array): Promise<string> => {
    const audio = Float32Array.from(samples, (s) => s / 32768);
    const { logits } = await model(await processor(audio));
    const [, frames, tokens] = logits.dims as [number, number, number];
    return ctcPhonemes(logits.data as Float32Array, frames, tokens, vocab);
  };
}
