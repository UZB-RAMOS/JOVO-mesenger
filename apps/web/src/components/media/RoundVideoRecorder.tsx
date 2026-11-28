import { Circle, Send, Square, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MAX_VIDEO_NOTE_MS } from '@jovo/shared';
import { formatDuration, pickRecorderMime } from '../../media';

export type RoundVideoResult = { file: File; durationMs: number; width: number; height: number };

/**
 * Round video message recorder (M37). The Telegram FAQ calls this a
 * "round video message"; in the API it is the `round_message` flag of
 * `documentAttributeVideo`. The circle here is a CSS mask — the recorded file
 * stays rectangular, exactly as Telegram's own square source video does.
 */
export function RoundVideoRecorder({ onDone, onClose }: { onDone: (result: RoundVideoResult) => void; onClose: () => void }) {
  const [state, setState] = useState<'idle' | 'recording' | 'preview'>('idle');
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState<{ url: string; file: File; durationMs: number } | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sizeRef = useRef({ width: 480, height: 480 });

  const stopTimer = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const teardown = useCallback(() => {
    stopTimer();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, [stopTimer]);

  useEffect(() => {
    let cancelled = false;
    async function openCamera() {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
        setError('Bu brauzer video yozishni qo‘llab-quvvatlamaydi');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 480 }, height: { ideal: 480 }, facingMode: 'user' },
          audio: true,
        });
        if (cancelled) { stream.getTracks().forEach((track) => track.stop()); return; }
        streamRef.current = stream;
        const track = stream.getVideoTracks()[0];
        const settings = track?.getSettings();
        sizeRef.current = { width: settings?.width ?? 480, height: settings?.height ?? 480 };
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
        }
      } catch (caught) {
        setError(caught instanceof Error && caught.name === 'NotAllowedError' ? 'Kamera yoki mikrofon ruxsati berilmadi' : 'Kamera ochilmadi');
      }
    }
    void openCamera();
    return () => { cancelled = true; teardown(); };
  }, [teardown]);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview.url); }, [preview]);

  function startRecording() {
    const stream = streamRef.current;
    if (!stream) return;
    const mimeType = pickRecorderMime(['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']);
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    recorderRef.current = recorder;
    chunksRef.current = [];
    recorder.ondataavailable = (event) => { if (event.data.size) chunksRef.current.push(event.data); };
    recorder.onstop = () => {
      stopTimer();
      const durationMs = Math.min(MAX_VIDEO_NOTE_MS, Date.now() - startedAtRef.current);
      const blob = new Blob(chunksRef.current, { type: 'video/webm' });
      if (!blob.size || durationMs < 500) { setState('idle'); return; }
      const file = new File([blob], `doira-video-${Date.now()}.webm`, { type: 'video/webm' });
      setPreview({ url: URL.createObjectURL(blob), file, durationMs });
      setState('preview');
    };
    startedAtRef.current = Date.now();
    recorder.start(250);
    setState('recording');
    setElapsed(0);
    timerRef.current = window.setInterval(() => {
      const spent = Date.now() - startedAtRef.current;
      setElapsed(spent);
      if (spent >= MAX_VIDEO_NOTE_MS) recorderRef.current?.stop();
    }, 100) as unknown as ReturnType<typeof setInterval>;
  }

  function send() {
    if (!preview) return;
    teardown();
    onDone({ file: preview.file, durationMs: preview.durationMs, ...sizeRef.current });
  }

  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Doira video xabar">
    <div className="round-recorder">
      <header>
        <strong>Doira video xabar</strong>
        <button type="button" onClick={onClose} aria-label="Yopish"><X size={20}/></button>
      </header>
      {error
        ? <p className="round-error" role="alert">{error}</p>
        : <>
          <div className="round-frame">
            {state === 'preview' && preview
              ? <video ref={previewRef} src={preview.url} loop autoPlay playsInline controls={false} onClick={() => previewRef.current?.play().catch(() => undefined)}/>
              : <video ref={videoRef} muted playsInline/>}
            {state === 'recording' && <span className="round-ring" aria-hidden="true"/>}
          </div>
          <p className="round-meta">
            {state === 'recording' ? `${formatDuration(elapsed)} / ${formatDuration(MAX_VIDEO_NOTE_MS)}` : null}
            {state === 'preview' && preview ? `Uzunligi ${formatDuration(preview.durationMs)}` : null}
            {state === 'idle' ? `Eng ko‘pi ${formatDuration(MAX_VIDEO_NOTE_MS)}` : null}
          </p>
          <div className="round-actions">
            {state === 'idle' && <button type="button" className="round-record" onClick={startRecording}><Circle size={18}/>Yozishni boshlash</button>}
            {state === 'recording' && <button type="button" className="round-stop" onClick={() => recorderRef.current?.stop()}><Square size={16}/>To‘xtatish</button>}
            {state === 'preview' && <>
              <button type="button" className="round-retake" onClick={() => { setPreview(null); setState('idle'); }}>Qayta yozish</button>
              <button type="button" className="round-send" onClick={send}><Send size={16}/>Yuborish</button>
            </>}
          </div>
        </>}
    </div>
  </div>;
}
