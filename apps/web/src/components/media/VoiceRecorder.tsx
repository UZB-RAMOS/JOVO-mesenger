import { Check, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MAX_VOICE_MS, WAVEFORM_PEAKS } from '@jovo/shared';
import { downsampleWaveform, formatDuration, pickRecorderMime } from '../../media';

export type VoiceResult = { file: File; durationMs: number; waveform: number[] };

/**
 * Voice message recorder (M37). Mirrors Telegram's own entry point —
 * "Tap and hold the microphone icon to record a voice message" — but a click
 * starts and a click stops, because a desktop browser loses pointer capture
 * when the window moves. The live loudness samples are reduced to the 5-bit
 * peaks a voice message stores (see downsampleWaveform).
 */
export function VoiceRecorder({ onDone, onCancel }: { onDone: (result: VoiceResult) => void; onCancel: () => void }) {
  const [elapsed, setElapsed] = useState(0);
  const [live, setLive] = useState<number[]>([]);
  const [error, setError] = useState('');
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const samplesRef = useRef<number[]>([]);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const keepRef = useRef(false);
  // The recorder is started once in an effect, so its callbacks are read
  // through refs — kept current in an effect, never during render.
  const doneRef = useRef(onDone);
  const cancelRef = useRef(onCancel);
  useEffect(() => { doneRef.current = onDone; cancelRef.current = onCancel; }, [onDone, onCancel]);

  const teardown = useCallback(() => {
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    void audioContextRef.current?.close().catch(() => undefined);
    audioContextRef.current = null;
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function start() {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setError('Bu brauzer ovoz yozishni qo‘llab-quvvatlamaydi');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        const mimeType = pickRecorderMime(['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4']);
        const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
        recorderRef.current = recorder;
        chunksRef.current = [];
        recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
        recorder.onstop = () => {
          const durationMs = Math.min(MAX_VOICE_MS, Date.now() - startedAtRef.current);
          const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
          teardown();
          if (!keepRef.current || blob.size === 0 || durationMs < 400) { cancelRef.current(); return; }
          // The server allowlist matches plain container types, so the codec
          // parameter is dropped from the name we declare.
          const file = new File([blob], `ovoz-${Date.now()}.webm`, { type: 'audio/webm' });
          doneRef.current({ file, durationMs, waveform: downsampleWaveform(samplesRef.current) });
        };
        const context = new AudioContext();
        audioContextRef.current = context;
        const analyser = context.createAnalyser();
        analyser.fftSize = 512;
        context.createMediaStreamSource(stream).connect(analyser);
        const buffer = new Uint8Array(analyser.fftSize);
        samplesRef.current = [];
        startedAtRef.current = Date.now();
        recorder.start(250);
        const tick = () => {
          analyser.getByteTimeDomainData(buffer);
          let sum = 0;
          for (const value of buffer) sum += (value - 128) ** 2;
          const rms = Math.sqrt(sum / buffer.length) / 128;
          samplesRef.current.push(rms);
          const spent = Date.now() - startedAtRef.current;
          setElapsed(spent);
          setLive(downsampleWaveform(samplesRef.current, Math.min(WAVEFORM_PEAKS, 28)));
          if (spent >= MAX_VOICE_MS) { keepRef.current = true; recorder.stop(); return; }
          frameRef.current = window.requestAnimationFrame(tick);
        };
        frameRef.current = window.requestAnimationFrame(tick);
      } catch (caught) {
        teardown();
        setError(caught instanceof Error && caught.name === 'NotAllowedError' ? 'Mikrofon ruxsati berilmadi' : 'Ovoz yozilmadi');
      }
    }
    void start();
    return () => {
      cancelled = true;
      if (recorderRef.current?.state === 'recording') { keepRef.current = false; recorderRef.current.stop(); }
      teardown();
    };
  }, [teardown]);

  function finish(keep: boolean) {
    keepRef.current = keep;
    const recorder = recorderRef.current;
    // `onstop` does the rest; with no live recorder there is nothing to keep.
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    else onCancel();
  }

  if (error) {
    return <div className="voice-recorder error" role="alert">
      <span>{error}</span>
      <button type="button" onClick={onCancel} aria-label="Bekor qilish"><Trash2 size={18}/></button>
    </div>;
  }

  return <div className="voice-recorder" role="group" aria-label="Ovozli xabar yozilmoqda">
    <button type="button" className="voice-cancel" onClick={() => finish(false)} aria-label="Yozuvni bekor qilish"><Trash2 size={18}/></button>
    <span className="voice-dot" aria-hidden="true"/>
    <time className="voice-elapsed">{formatDuration(elapsed)}</time>
    <div className="voice-live" aria-hidden="true">
      {live.map((peak, index) => <i key={index} style={{ height: `${10 + (peak / 31) * 90}%` }}/>)}
    </div>
    <button type="button" className="voice-send" onClick={() => finish(true)} aria-label="Ovozli xabarni yuborish"><Check size={18}/></button>
  </div>;
}
