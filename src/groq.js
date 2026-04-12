// ─── Groq Whisper API client (browser-direct, no backend needed) ───────────────
// Free tier: 7,200 audio-minutes/day. CORS-enabled by Groq.

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/audio/transcriptions';
const MODEL         = 'whisper-large-v3-turbo'; // fastest Groq Whisper model

// Supported BCP-47 codes → Whisper language codes
const LANG_MAP = {
  'en': 'en', 'es': 'es', 'fr': 'fr', 'de': 'de', 'pt': 'pt',
  'hi': 'hi', 'ja': 'ja', 'ko': 'ko', 'zh': 'zh', 'zh-TW': 'zh',
  'ar': 'ar', 'ru': 'ru', 'id': 'id', 'tr': 'tr', 'it': 'it',
  'nl': 'nl', 'pl': 'pl', 'th': 'th', 'vi': 'vi', 'bn': 'bn', 'ur': 'ur',
};

/**
 * Transcribe an audio Blob via Groq Whisper.
 * Returns { text, confidence, language, duration } or null on failure.
 */
export async function transcribeWithGroq(audioBlob, apiKey, lang = 'en', prompt = '') {
  if (!apiKey) return null;
  if (audioBlob.size < 1000) return null; // skip tiny chunks (< 1 KB = silence)

  const whisperLang = LANG_MAP[lang] ?? lang.split('-')[0];

  const form = new FormData();
  form.append('file',             new File([audioBlob], 'audio.webm', { type: audioBlob.type }));
  form.append('model',            MODEL);
  form.append('language',         whisperLang);
  form.append('response_format',  'verbose_json');
  form.append('temperature',      '0');
  if (prompt) form.append('prompt', prompt); // seed with prior context for accuracy

  try {
    const res = await fetch(GROQ_ENDPOINT, {
      method:  'POST',
      headers: { Authorization: `Bearer ${apiKey}` },
      body:    form,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      // 401 = bad key, 429 = rate limit — surface these
      if (res.status === 401) throw new Error('GROQ_AUTH');
      if (res.status === 429) throw new Error('GROQ_RATELIMIT');
      console.warn('Groq error', res.status, err);
      return null;
    }

    const data = await res.json();
    const text = data.text?.trim() ?? '';
    if (!text) return null;

    // Groq verbose_json returns per-segment avg_logprob → convert to 0-100 confidence
    const segments   = data.segments ?? [];
    const avgLogProb = segments.length
      ? segments.reduce((s, seg) => s + (seg.avg_logprob ?? -0.3), 0) / segments.length
      : -0.3;
    // logprob is ≤ 0; map [-1, 0] → [0, 100] roughly
    const confidence = Math.min(100, Math.max(0, Math.round((1 + avgLogProb) * 100)));

    return {
      text,
      confidence,
      language:  data.language ?? whisperLang,
      duration:  data.duration ?? 0,
      segments,
    };
  } catch (e) {
    if (e.message === 'GROQ_AUTH' || e.message === 'GROQ_RATELIMIT') throw e;
    console.warn('Groq transcription failed:', e.message);
    return null;
  }
}

/** Validate an API key format (starts with gsk_) */
export function isValidGroqKey(key) {
  return typeof key === 'string' && key.startsWith('gsk_') && key.length > 20;
}
