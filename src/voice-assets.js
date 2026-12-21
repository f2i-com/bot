// Keep the studio, preview, downloads and conversation on the same engine/model pair.
const version = "1.7.0";

export function embedAssetUrl(name) {
  return new URL(`../embed/${name}?v=${version}`, import.meta.url).href;
}

export function voiceAssetUrls(base) {
  return {
    wasmUrl: new URL(`vendor/tts/tts.wasm?v=${version}`, base).href,
    neuralUrl: new URL(`vendor/tts/neural.ttsn?v=${version}`, base).href,
  };
}

export const { wasmUrl: TTS_WASM_URL, neuralUrl: NEURAL_URL } = voiceAssetUrls(new URL("../", import.meta.url));
