// The model bytes can be shared. The overlay itself belongs to each TTS instance.
const models = new Map();

export function loadNeuralBytes(url) {
  const key = String(url);
  if (!models.has(key)) {
    const pending = fetch(key).then(async response => {
      if (!response.ok) throw new Error(`Could not load neural.ttsn (${response.status})`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      // A static host may respond with its HTML fallback and a 200 status.
      if (String.fromCharCode(...bytes.subarray(0, 4)) !== "TTSN") {
        throw new Error("Invalid neural.ttsn voice model");
      }
      return bytes;
    }).catch(error => {
      models.delete(key);
      throw error;
    });
    models.set(key, pending);
  }
  return models.get(key);
}

export async function enableNeuralVoice(voice, loadBytes) {
  try {
    if (!voice.hasOverlay()) voice.loadOverlay(await loadBytes());
    return true;
  } catch (error) {
    console.warn("[bot.computer] Neural voice unavailable. Using the classic voice.", error);
    return false;
  }
}
