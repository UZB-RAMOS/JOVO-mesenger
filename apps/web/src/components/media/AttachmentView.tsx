import { Download, EyeOff, FileText, Flame, Gauge, Pause, PictureInPicture2, Play, Timer } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { AttachmentDto } from '@jovo/shared';
import { api } from '../../api';
import { flatWaveform, formatDuration } from '../../media';

const SPEEDS = [1, 1.5, 2] as const;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** A GIF or a muted looping video — `documentAttributeAnimated` in Telegram's API. */
function AnimationView({ attachment }: { attachment: AttachmentDto }) {
  if (attachment.kind === 'IMAGE') {
    return <div className="attachment-animation">
      <img src={attachment.url} alt={attachment.fileName} loading="lazy"/>
      <span className="gif-badge">GIF</span>
    </div>;
  }
  return <div className="attachment-animation">
    <video src={attachment.url} autoPlay loop muted playsInline/>
    <span className="gif-badge">GIF</span>
  </div>;
}

/** Voice message player: waveform, seek, playback speed. */
function VoiceView({ attachment }: { attachment: AttachmentDto }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const peaks = useMemo(() => (attachment.waveform?.length ? attachment.waveform : flatWaveform()), [attachment.waveform]);
  const total = attachment.durationMs ?? 0;

  useEffect(() => { if (audioRef.current) audioRef.current.playbackRate = speed; }, [speed]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => undefined);
    else audio.pause();
  }

  function seekTo(event: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current;
    const box = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    if (audio && Number.isFinite(audio.duration)) audio.currentTime = audio.duration * ratio;
    else if (total) setPosition(total * ratio);
  }

  const elapsed = position || 0;
  const progress = total ? Math.min(1, elapsed / total) : 0;

  return <div className="attachment-voice">
    <button type="button" className="voice-play" onClick={toggle} aria-label={playing ? 'To‘xtatish' : 'Tinglash'}>
      {playing ? <Pause size={18}/> : <Play size={18}/>}
    </button>
    <div className="voice-wave" onClick={seekTo} role="presentation">
      {peaks.map((peak, index) => <i
        key={index}
        className={index / peaks.length <= progress ? 'played' : ''}
        style={{ height: `${12 + (peak / 31) * 88}%` }}
      />)}
    </div>
    <span className="voice-time">{formatDuration(elapsed)}{total ? ` / ${formatDuration(total)}` : ''}</span>
    <button
      type="button"
      className="voice-speed"
      onClick={() => setSpeed((current) => SPEEDS[(SPEEDS.indexOf(current as 1) + 1) % SPEEDS.length]!)}
      aria-label="Tinglash tezligi"
    >{speed}×</button>
    <audio
      ref={audioRef}
      src={attachment.url}
      preload="metadata"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnded={() => { setPlaying(false); setPosition(0); }}
      onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime * 1000)}
    />
  </div>;
}

/**
 * Video player with playback speed and picture-in-picture, honouring the
 * editor's trim window and mute choice. Round videos (`round_message`) get the
 * circular frame.
 */
function VideoView({ attachment }: { attachment: AttachmentDto }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [speed, setSpeed] = useState<number>(1);
  const [speedOpen, setSpeedOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const round = attachment.mediaRole === 'VIDEO_NOTE';
  const startSec = (attachment.trimStartMs ?? 0) / 1000;
  const endSec = attachment.trimEndMs !== null ? attachment.trimEndMs / 1000 : null;

  useEffect(() => { if (videoRef.current) videoRef.current.playbackRate = speed; }, [speed]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      if (video.currentTime < startSec || (endSec !== null && video.currentTime >= endSec)) video.currentTime = startSec;
      void video.play().catch(() => undefined);
    } else video.pause();
  }

  async function pip() {
    const video = videoRef.current;
    if (!video) return;
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else if (typeof video.requestPictureInPicture === 'function') await video.requestPictureInPicture();
    } catch { /* the browser may refuse without a user gesture */ }
  }

  const pipSupported = typeof document !== 'undefined' && document.pictureInPictureEnabled;

  return <div className={`attachment-video ${round ? 'round' : ''}`}>
    <video
      ref={videoRef}
      src={attachment.url}
      poster={attachment.coverUrl ?? undefined}
      muted={attachment.mutedAudio}
      loop={round}
      playsInline
      onClick={toggle}
      onLoadedMetadata={(event) => { if (startSec) event.currentTarget.currentTime = startSec; }}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onTimeUpdate={(event) => {
        if (endSec !== null && event.currentTarget.currentTime >= endSec) {
          if (round) event.currentTarget.currentTime = startSec;
          else event.currentTarget.pause();
        }
      }}
    />
    <div className="video-controls">
      <button type="button" onClick={toggle} aria-label={playing ? 'To‘xtatish' : 'Ijro etish'}>{playing ? <Pause size={16}/> : <Play size={16}/>}</button>
      {attachment.durationMs ? <span className="video-duration">{formatDuration(attachment.durationMs)}</span> : null}
      {attachment.mutedAudio && <span className="video-flag">ovozsiz</span>}
      {attachment.trimStartMs !== null && <span className="video-flag">qirqilgan</span>}
      <button type="button" onClick={() => setSpeedOpen((value) => !value)} aria-label="Ijro tezligi"><Gauge size={16}/>{speed}×</button>
      {speedOpen && <div className="speed-menu" role="menu">
        {SPEEDS.map((value) => <button key={value} type="button" className={speed === value ? 'active' : ''} onClick={() => { setSpeed(value); setSpeedOpen(false); }}>{value}×</button>)}
      </div>}
      {pipSupported && <button type="button" onClick={() => void pip()} aria-label="Alohida oynada"><PictureInPicture2 size={16}/></button>}
    </div>
  </div>;
}

function FileView({ attachment }: { attachment: AttachmentDto }) {
  return <a className="attachment-file" href={attachment.url} target="_blank" rel="noreferrer">
    <span className="attachment-file-icon"><FileText size={20}/></span>
    <span className="attachment-file-meta"><strong>{attachment.fileName}</strong><small>{formatBytes(attachment.size)}</small></span>
    <Download size={18}/>
  </a>;
}

function AudioView({ attachment }: { attachment: AttachmentDto }) {
  return <div className="attachment-audio">
    <strong>{attachment.fileName}</strong>
    <audio src={attachment.url} controls preload="metadata"/>
  </div>;
}

/** The media itself, once spoiler and self-destruct wrappers have let it through. */
function MediaBody({ attachment, onOpenImage }: { attachment: AttachmentDto; onOpenImage: (attachment: AttachmentDto) => void }) {
  if (attachment.mediaRole === 'ANIMATION') return <AnimationView attachment={attachment}/>;
  if (attachment.mediaRole === 'VOICE') return <VoiceView attachment={attachment}/>;
  if (attachment.kind === 'IMAGE') {
    return <button type="button" className="attachment-image" onClick={() => onOpenImage(attachment)}>
      <img src={attachment.url} alt={attachment.fileName} loading="lazy"/>
    </button>;
  }
  if (attachment.kind === 'VIDEO') return <VideoView attachment={attachment}/>;
  if (attachment.kind === 'AUDIO') return <AudioView attachment={attachment}/>;
  return <FileView attachment={attachment}/>;
}

/**
 * One attachment in a bubble, with the two wrappers Telegram also puts around
 * media: a spoiler (hidden until tapped) and self-destruct / view-once.
 *
 * `mine` means the current user uploaded it — the sender may look at their own
 * self-destructing media without consuming it, which is also how the server
 * behaves.
 */
export function AttachmentView({
  attachment,
  mine,
  onOpenImage,
  onError,
}: {
  attachment: AttachmentDto;
  mine: boolean;
  onOpenImage: (attachment: AttachmentDto) => void;
  onError: (message: string) => void;
}) {
  const selfDestruct = attachment.viewOnce || attachment.ttlSeconds !== null;
  const [revealed, setRevealed] = useState(!attachment.spoiler);
  const [opened, setOpened] = useState(!selfDestruct);
  const [destroyed, setDestroyed] = useState(attachment.destroyed);
  const [remaining, setRemaining] = useState<number | null>(null);
  const expiresRef = useRef<number | null>(attachment.expiresAt ? Date.parse(attachment.expiresAt) : null);

  // Countdown for an attachment whose timer is already running.
  useEffect(() => {
    if (!opened || destroyed || expiresRef.current === null) return;
    const tick = () => {
      const left = expiresRef.current! - Date.now();
      setRemaining(Math.max(0, left));
      if (left <= 0) { setDestroyed(true); setOpened(false); }
    };
    tick();
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [opened, destroyed]);

  async function open() {
    if (destroyed) return;
    try {
      const updated = await api<AttachmentDto>(`/api/uploads/${attachment.id}/view`, { method: 'POST' });
      expiresRef.current = updated.expiresAt ? Date.parse(updated.expiresAt) : null;
      setDestroyed(updated.destroyed);
      setOpened(!updated.destroyed);
      // The sealed screen was already the deliberate "open it" step, and the
      // timer is now running: leaving a spoiler on top would burn the single
      // view on a blurred picture.
      setRevealed(true);
    } catch (caught) {
      setDestroyed(true);
      onError(caught instanceof Error ? caught.message : 'Media ochilmadi');
    }
  }

  async function close() {
    setOpened(false);
    if (mine) return;
    try {
      await api<AttachmentDto>(`/api/uploads/${attachment.id}/destroy`, { method: 'POST' });
    } catch { /* the lazy server-side check will remove it anyway */ }
    setDestroyed(true);
  }

  if (destroyed) {
    return <div className="attachment-destroyed"><Flame size={16}/><span>Media o‘z-o‘zini o‘chirdi</span></div>;
  }

  if (selfDestruct && !opened) {
    return <button type="button" className="attachment-sealed" onClick={() => void open()}>
      <Timer size={18}/>
      <span>{attachment.viewOnce ? 'Bir marta ko‘rish' : `${attachment.ttlSeconds} soniya`}</span>
      <small>{mine ? 'Ko‘rish (yuboruvchi sarflamaydi)' : 'Ochish uchun bosing'}</small>
    </button>;
  }

  if (!revealed) {
    return <button type="button" className="attachment-spoiler" onClick={() => setRevealed(true)} aria-label="Spoilerni ochish">
      <span className="spoiler-blur"><MediaBody attachment={attachment} onOpenImage={() => undefined}/></span>
      <span className="spoiler-hint"><EyeOff size={16}/>Ko‘rsatish</span>
    </button>;
  }

  return <div className="attachment-wrap">
    <MediaBody attachment={attachment} onOpenImage={onOpenImage}/>
    {selfDestruct && <div className="destruct-bar">
      <Timer size={14}/>
      <span>{remaining !== null ? `${Math.ceil(remaining / 1000)} s` : '—'}</span>
      <button type="button" onClick={() => void close()}>Yopish</button>
    </div>}
  </div>;
}
