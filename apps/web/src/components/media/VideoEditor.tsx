import { Check, Image as ImageIcon, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { captureVideoFrame, formatDuration } from '../../media';

export type VideoEditResult = {
  trimStartMs: number | null;
  trimEndMs: number | null;
  mutedAudio: boolean;
  coverFile: File | null;
  durationMs: number | null;
  width: number | null;
  height: number | null;
};

/**
 * Video editor (M37): trim, mute and cover frame.
 *
 * Honest limit, stated in the UI too: the browser cannot re-encode the file
 * here, so trimming is stored as metadata and the player honours it — the
 * uploaded bytes stay whole. Telegram's clients re-encode instead; its FAQ
 * describes the trim itself as being able to "cut off the start or the end"
 * before sending. The cover frame mirrors
 * `documentAttributeVideo.video_start_ts`.
 */
export function VideoEditor({
  file,
  onDone,
  onSkipEdits,
  onCancel,
}: {
  file: File;
  onDone: (result: VideoEditResult) => void;
  /** Attach the video untouched. */
  onSkipEdits: () => void;
  /** Do not attach this video at all. */
  onCancel: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [url] = useState(() => URL.createObjectURL(file));
  const [duration, setDuration] = useState(0);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(0);
  const [muted, setMuted] = useState(false);
  const [cover, setCover] = useState<{ file: File; url: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => () => { URL.revokeObjectURL(url); }, [url]);
  useEffect(() => () => { if (cover) URL.revokeObjectURL(cover.url); }, [cover]);

  function onLoaded() {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    setDuration(video.duration);
    setEnd(video.duration);
  }

  function seek(seconds: number) {
    const video = videoRef.current;
    if (video) video.currentTime = seconds;
  }

  async function pickCover() {
    const video = videoRef.current;
    if (!video) return;
    setBusy(true);
    try {
      const captured = await captureVideoFrame(video, 'muqova.jpg');
      if (captured) {
        if (cover) URL.revokeObjectURL(cover.url);
        setCover({ file: captured, url: URL.createObjectURL(captured) });
      }
    } finally {
      setBusy(false);
    }
  }

  function finish() {
    const video = videoRef.current;
    const trimmed = start > 0.05 || (duration > 0 && end < duration - 0.05);
    onDone({
      trimStartMs: trimmed ? Math.round(start * 1000) : null,
      trimEndMs: trimmed ? Math.round(end * 1000) : null,
      mutedAudio: muted,
      coverFile: cover?.file ?? null,
      durationMs: duration ? Math.round(duration * 1000) : null,
      width: video?.videoWidth || null,
      height: video?.videoHeight || null,
    });
  }

  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Video tahrirchisi">
    <div className="video-editor">
      <header>
        <strong>Videoni tahrirlash</strong>
        <button type="button" onClick={onCancel} aria-label="Yopish"><X size={20}/></button>
      </header>
      <video ref={videoRef} src={url} onLoadedMetadata={onLoaded} controls playsInline muted={muted}/>
      <div className="trim-row">
        <label>
          <span>Boshi — {formatDuration(start * 1000)}</span>
          <input
            type="range" min={0} max={Math.max(duration, 0.1)} step={0.1} value={start}
            onChange={(event) => { const value = Math.min(Number(event.target.value), end - 0.2); setStart(Math.max(0, value)); seek(Math.max(0, value)); }}
          />
        </label>
        <label>
          <span>Oxiri — {formatDuration(end * 1000)}</span>
          <input
            type="range" min={0} max={Math.max(duration, 0.1)} step={0.1} value={end}
            onChange={(event) => { const value = Math.max(Number(event.target.value), start + 0.2); setEnd(Math.min(duration || value, value)); seek(Math.min(duration || value, value)); }}
          />
        </label>
      </div>
      <p className="editor-note">
        Qirqish <strong>metama’lumot</strong> sifatida saqlanadi: pleyer shu oraliqni ijro etadi, fayl
        qayta kodlanmaydi. Uzunligi: {duration ? formatDuration((end - start) * 1000) : '—'}.
      </p>
      <div className="editor-tools">
        <button type="button" className={muted ? 'active' : ''} onClick={() => setMuted((value) => !value)}>
          {muted ? <VolumeX size={18}/> : <Volume2 size={18}/>}{muted ? 'Ovozsiz' : 'Ovozli'}
        </button>
        <button type="button" onClick={() => void pickCover()} disabled={busy}><ImageIcon size={18}/>Shu kadrni muqova qilish</button>
        {cover && <img className="cover-thumb" src={cover.url} alt="Tanlangan muqova"/>}
      </div>
      <footer>
        <button type="button" className="ghost" onClick={onSkipEdits}>Tahrirsiz qo‘shish</button>
        <button type="button" className="primary" onClick={finish}><Check size={16}/>Tayyor</button>
      </footer>
    </div>
  </div>;
}
