import { VIEW_ONCE_GRACE_SECONDS, type AttachmentDto, type MediaRole } from '@jovo/shared';

/**
 * Attachment row shape shared by the uploads and chats services, so the
 * attachment DTO is built in exactly one place.
 */
export type AttachmentRow = {
  id: string;
  kind: string;
  fileName: string;
  mimeType: string;
  size: number;
  width: number | null;
  height: number | null;
  mediaRole: string;
  durationMs: number | null;
  waveform: string | null;
  spoiler: boolean;
  ttlSeconds: number | null;
  viewOnce: boolean;
  viewedAt: Date | null;
  destroyedAt: Date | null;
  trimStartMs: number | null;
  trimEndMs: number | null;
  mutedAudio: boolean;
  coverId: string | null;
};

type UrlSigner = { signedUrl(attachmentId: string): string };

/**
 * When the bytes disappear. The uploader keeps their own media; a recipient's
 * first view starts the clock. View-once media gets a short grace window so the
 * viewer's player can finish loading it.
 */
export function attachmentExpiry(row: Pick<AttachmentRow, 'viewedAt' | 'ttlSeconds' | 'viewOnce'>): Date | null {
  if (!row.viewedAt) return null;
  const seconds = row.viewOnce ? VIEW_ONCE_GRACE_SECONDS : row.ttlSeconds;
  if (!seconds) return null;
  return new Date(row.viewedAt.getTime() + seconds * 1000);
}

export function mapAttachment(row: AttachmentRow, storage: UrlSigner, now = Date.now()): AttachmentDto {
  const expiresAt = attachmentExpiry(row);
  return {
    id: row.id,
    kind: row.kind as AttachmentDto['kind'],
    fileName: row.fileName,
    mimeType: row.mimeType,
    size: row.size,
    width: row.width ?? null,
    height: row.height ?? null,
    url: storage.signedUrl(row.id),
    mediaRole: (row.mediaRole ?? 'PLAIN') as MediaRole,
    durationMs: row.durationMs ?? null,
    waveform: parseWaveform(row.waveform),
    spoiler: Boolean(row.spoiler),
    ttlSeconds: row.ttlSeconds ?? null,
    viewOnce: Boolean(row.viewOnce),
    viewedAt: row.viewedAt?.toISOString() ?? null,
    expiresAt: expiresAt?.toISOString() ?? null,
    destroyed: Boolean(row.destroyedAt) || (expiresAt !== null && expiresAt.getTime() <= now),
    trimStartMs: row.trimStartMs ?? null,
    trimEndMs: row.trimEndMs ?? null,
    mutedAudio: Boolean(row.mutedAudio),
    coverUrl: row.coverId ? storage.signedUrl(row.coverId) : null,
  };
}

/** Stored as a JSON array of 5-bit peaks; a corrupt value must not break a chat. */
function parseWaveform(value: string | null): number[] | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? parsed.filter((item): item is number => typeof item === 'number') : null;
  } catch {
    return null;
  }
}
