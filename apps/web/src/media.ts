import { WAVEFORM_MAX_VALUE, WAVEFORM_PEAKS } from '@jovo/shared';

/** mm:ss — used by the voice player, the recorder and the video editor. */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

/** Quality the composer offers: compressed (default) or untouched bytes. */
export type SendQuality = 'compressed' | 'original';

export const COMPRESSED_MAX_EDGE = 1280;
export const COMPRESSED_JPEG_QUALITY = 0.82;

/**
 * Re-encodes a photo so a chat does not carry a 12 MP original by default.
 * Telegram's own FAQ describes the choice the other way round: sending a photo
 * "As a file" keeps "the original photo with no compression at all".
 * `original` therefore returns the file untouched.
 */
export async function compressImage(file: File, quality: SendQuality): Promise<File> {
  if (quality === 'original' || !file.type.startsWith('image/') || file.type === 'image/gif') return file;
  const bitmap = await loadBitmap(file);
  const scale = Math.min(1, COMPRESSED_MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return file;
  context.drawImage(bitmap, 0, 0, width, height);
  const blob = await canvasToBlob(canvas, 'image/jpeg', COMPRESSED_JPEG_QUALITY);
  if (!blob || blob.size >= file.size) return file;
  return new File([blob], replaceExtension(file.name, 'jpg'), { type: 'image/jpeg' });
}

export function replaceExtension(name: string, extension: string): string {
  const base = name.replace(/\.[^.]+$/, '');
  return `${base || 'media'}.${extension}`;
}

export async function loadBitmap(file: Blob): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(file);
    } catch {
      /* fall through to the <img> path (jsdom, exotic formats) */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    return await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Rasm o‘qilmadi'));
      image.src = url;
    });
  } finally {
    // The bitmap is already decoded into the element by the time it loads.
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), type, quality));
}

/**
 * Grabs one frame of a video as a JPEG — this is how the video editor produces
 * a cover (poster) image. Telegram's API carries the same idea as
 * `documentAttributeVideo.video_start_ts`: "the frame of the video that should
 * be used as static preview and thumbnail".
 */
export async function captureVideoFrame(video: HTMLVideoElement, fileName = 'cover.jpg'): Promise<File | null> {
  const width = video.videoWidth;
  const height = video.videoHeight;
  if (!width || !height) return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) return null;
  context.drawImage(video, 0, 0, width, height);
  const blob = await canvasToBlob(canvas, 'image/jpeg', 0.85);
  return blob ? new File([blob], fileName, { type: 'image/jpeg' }) : null;
}

/** Picks the first container the browser's MediaRecorder actually supports. */
export function pickRecorderMime(candidates: string[]): string | undefined {
  if (typeof MediaRecorder === 'undefined') return undefined;
  return candidates.find((candidate) => MediaRecorder.isTypeSupported(candidate));
}

/**
 * Reduces raw loudness samples to the fixed number of peaks stored with a voice
 * message. Each peak is a 5-bit value (0–31), mirroring Telegram's
 * `documentAttributeAudio.waveform`, which "consists in a series of bitpacked
 * 5-bit values".
 */
export function downsampleWaveform(samples: number[], peaks = WAVEFORM_PEAKS): number[] {
  if (samples.length === 0) return new Array(peaks).fill(0);
  const result: number[] = [];
  const bucket = samples.length / peaks;
  for (let index = 0; index < peaks; index += 1) {
    const start = Math.floor(index * bucket);
    const end = Math.max(start + 1, Math.floor((index + 1) * bucket));
    let sum = 0;
    let count = 0;
    for (let cursor = start; cursor < end && cursor < samples.length; cursor += 1) {
      sum += samples[cursor]!;
      count += 1;
    }
    result.push(count ? sum / count : 0);
  }
  const loudest = Math.max(...result, 0.0001);
  return result.map((value) => Math.min(WAVEFORM_MAX_VALUE, Math.round((value / loudest) * WAVEFORM_MAX_VALUE)));
}

/** A placeholder waveform for audio we did not record ourselves. */
export function flatWaveform(peaks = WAVEFORM_PEAKS): number[] {
  return Array.from({ length: peaks }, (_, index) => 8 + ((index * 7) % 14));
}
