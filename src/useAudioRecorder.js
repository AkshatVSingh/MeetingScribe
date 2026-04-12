// ─── useAudioRecorder ──────────────────────────────────────────────────────────
// Captures audio in parallel with Web Speech API.
// Calls onChunk(blob, startMs, endMs) for each completed 3-second chunk.
// Also provides a real-time audio level (0-100) via onLevel(level).

import { useRef, useCallback } from 'react';

const CHUNK_MS    = 3000; // 3-second chunks → good balance of latency vs accuracy
const MIME_TYPES  = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/ogg;codecs=opus',
  'audio/mp4',
];

function getSupportedMime() {
  return MIME_TYPES.find((m) => MediaRecorder.isTypeSupported(m)) ?? '';
}

export function useAudioRecorder({ onChunk, onLevel }) {
  const mediaRecorderRef = useRef(null);
  const streamRef        = useRef(null);
  const analyserRef      = useRef(null);
  const animFrameRef     = useRef(null);
  const chunkStartRef    = useRef(0);
  const chunksRef        = useRef([]);

  const startLevelMonitor = useCallback((stream) => {
    if (!onLevel) return;
    const ctx      = new (window.AudioContext || window.webkitAudioContext)();
    const source   = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    analyserRef.current = { ctx, analyser };

    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((s, v) => s + v, 0) / data.length;
      onLevel(Math.min(100, Math.round(avg * 1.5)));
      animFrameRef.current = requestAnimationFrame(tick);
    };
    animFrameRef.current = requestAnimationFrame(tick);
  }, [onLevel]);

  const stopLevelMonitor = useCallback(() => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    if (analyserRef.current) {
      try { analyserRef.current.ctx.close(); } catch {}
      analyserRef.current = null;
    }
  }, []);

  const start = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate:       16000,
        },
      });
      streamRef.current = stream;
      startLevelMonitor(stream);

      const mime = getSupportedMime();
      const mr   = new MediaRecorder(stream, mime ? { mimeType: mime } : {});
      mediaRecorderRef.current = mr;
      chunksRef.current        = [];
      chunkStartRef.current    = Date.now();

      mr.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      mr.onstop = () => {
        if (chunksRef.current.length === 0) return;
        const blob     = new Blob(chunksRef.current, { type: mime || 'audio/webm' });
        const startMs  = chunkStartRef.current;
        const endMs    = Date.now();
        chunksRef.current     = [];
        chunkStartRef.current = endMs;
        onChunk?.(blob, startMs, endMs);
      };

      // Collect chunk every CHUNK_MS ms by restarting recorder
      const rotateChunk = () => {
        if (mr.state === 'recording') {
          mr.stop();          // triggers onstop → onChunk
          mr.start(CHUNK_MS); // immediately start next chunk
        }
      };

      mr.start(CHUNK_MS);
      // Use timeslice — browser fires ondataavailable automatically
      // But we also rotate manually to get clean chunk boundaries
      const intervalId = setInterval(rotateChunk, CHUNK_MS);
      mr._rotateInterval = intervalId;

      return true;
    } catch (e) {
      console.warn('AudioRecorder start failed:', e.message);
      return false;
    }
  }, [onChunk, startLevelMonitor]);

  const stop = useCallback(() => {
    const mr = mediaRecorderRef.current;
    if (mr) {
      clearInterval(mr._rotateInterval);
      if (mr.state !== 'inactive') {
        try { mr.stop(); } catch {}
      }
      mediaRecorderRef.current = null;
    }
    stopLevelMonitor();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, [stopLevelMonitor]);

  const pause = useCallback(() => {
    const mr = mediaRecorderRef.current;
    if (mr?.state === 'recording') {
      clearInterval(mr._rotateInterval);
      try { mr.pause(); } catch {}
    }
    stopLevelMonitor();
  }, [stopLevelMonitor]);

  const resume = useCallback(() => {
    const mr     = mediaRecorderRef.current;
    const stream = streamRef.current;
    if (!mr || !stream) return;
    if (mr.state === 'paused') {
      try { mr.resume(); } catch {}
      const rotateChunk = () => {
        if (mr.state === 'recording') { mr.stop(); mr.start(CHUNK_MS); }
      };
      mr._rotateInterval = setInterval(rotateChunk, CHUNK_MS);
      startLevelMonitor(stream);
    }
  }, [startLevelMonitor]);

  return { start, stop, pause, resume };
}
