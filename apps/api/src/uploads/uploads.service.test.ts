import { BadRequestException, ForbiddenException, GoneException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { VIEW_ONCE_GRACE_SECONDS } from '@jovo/shared';
import { UploadsService } from './uploads.service';

type Row = Record<string, unknown>;

function createService(row: Row) {
  const prisma = {
    messageAttachment: {
      findUnique: vi.fn().mockImplementation(({ include }: { include?: unknown }) =>
        Promise.resolve(include ? { ...row, message: { chatId: 'chat-id', senderId: 'alice-id' } } : row),
      ),
      update: vi.fn().mockImplementation(({ data }: { data: Row }) => Promise.resolve({ ...row, ...data })),
    },
    chatMember: { findUnique: vi.fn().mockResolvedValue({ leftAt: null }) },
  };
  const storage = {
    signedUrl: vi.fn().mockReturnValue('https://signed.example/file'),
    remove: vi.fn().mockResolvedValue(undefined),
    readStream: vi.fn().mockReturnValue('stream'),
    verifySignature: vi.fn().mockReturnValue(true),
  };
  return { service: new UploadsService(prisma as never, storage as never), prisma, storage };
}

const baseRow: Row = {
  id: 'attachment-id',
  messageId: 'message-id',
  uploaderId: 'alice-id',
  kind: 'IMAGE',
  storageKey: 'attachment-id',
  fileName: 'rasm.jpg',
  mimeType: 'image/jpeg',
  size: 1234,
  width: 100,
  height: 80,
  mediaRole: 'PLAIN',
  durationMs: null,
  waveform: null,
  spoiler: false,
  ttlSeconds: null,
  viewOnce: false,
  viewedAt: null,
  destroyedAt: null,
  trimStartMs: null,
  trimEndMs: null,
  mutedAudio: false,
  coverId: null,
};

describe('self-destructing media', () => {
  it('starts the timer when a recipient opens it', async () => {
    const { service, prisma } = createService({ ...baseRow, ttlSeconds: 10 });
    const result = await service.markViewed('bob-id', 'attachment-id');
    expect(prisma.messageAttachment.update).toHaveBeenCalledOnce();
    expect(result.viewedAt).not.toBeNull();
    expect(result.expiresAt).not.toBeNull();
    expect(result.destroyed).toBe(false);
  });

  it('does not consume the uploader’s own view', async () => {
    const { service, prisma } = createService({ ...baseRow, ttlSeconds: 10 });
    const result = await service.markViewed('alice-id', 'attachment-id');
    expect(prisma.messageAttachment.update).not.toHaveBeenCalled();
    expect(result.viewedAt).toBeNull();
  });

  it('uses the view-once grace window for the expiry', async () => {
    const viewedAt = new Date('2026-11-27T10:00:00.000Z');
    const { service } = createService({ ...baseRow, viewOnce: true, viewedAt });
    const result = await service.markViewed('bob-id', 'attachment-id');
    expect(result.expiresAt).toBe(new Date(viewedAt.getTime() + VIEW_ONCE_GRACE_SECONDS * 1000).toISOString());
  });

  it('deletes the bytes when the viewer closes it', async () => {
    const { service, storage, prisma } = createService({ ...baseRow, viewOnce: true, viewedAt: new Date() });
    const result = await service.destroy('bob-id', 'attachment-id');
    expect(storage.remove).toHaveBeenCalledWith('attachment-id');
    expect(prisma.messageAttachment.update).toHaveBeenCalledOnce();
    expect(result.destroyed).toBe(true);
  });

  it('refuses to destroy media that has no timer', async () => {
    const { service, storage } = createService(baseRow);
    await expect(service.destroy('bob-id', 'attachment-id')).rejects.toBeInstanceOf(BadRequestException);
    expect(storage.remove).not.toHaveBeenCalled();
  });

  it('keeps a non-member out of the chat’s media', async () => {
    const { service, prisma } = createService({ ...baseRow, ttlSeconds: 5 });
    prisma.chatMember.findUnique.mockResolvedValueOnce(null);
    await expect(service.markViewed('carol-id', 'attachment-id')).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('removes an expired file on the next request instead of serving it', async () => {
    const stale = new Date(Date.now() - 60_000);
    const { service, storage } = createService({ ...baseRow, ttlSeconds: 5, viewedAt: stale });
    await expect(service.serve('attachment-id', 0, 'sig')).rejects.toBeInstanceOf(GoneException);
    expect(storage.remove).toHaveBeenCalledWith('attachment-id');
  });

  it('serves media whose timer is still running', async () => {
    const { service } = createService({ ...baseRow, ttlSeconds: 60, viewedAt: new Date() });
    await expect(service.serve('attachment-id', 0, 'sig')).resolves.toMatchObject({ mimeType: 'image/jpeg' });
  });
});

describe('unsent attachment metadata', () => {
  it('clears the timer when ttlSeconds is 0', async () => {
    const { service, prisma } = createService({ ...baseRow, messageId: null, ttlSeconds: 10 });
    await service.updateMeta('alice-id', 'attachment-id', { ttlSeconds: 0, viewOnce: false });
    expect(prisma.messageAttachment.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ ttlSeconds: null, viewOnce: false }) }),
    );
  });

  it('stores the spoiler flag', async () => {
    const { service, prisma } = createService({ ...baseRow, messageId: null });
    const result = await service.updateMeta('alice-id', 'attachment-id', { spoiler: true });
    expect(prisma.messageAttachment.update).toHaveBeenCalledWith(
      expect.objectContaining({ data: { spoiler: true } }),
    );
    expect(result.spoiler).toBe(true);
  });

  it('refuses to change an attachment that was already sent', async () => {
    const { service } = createService(baseRow);
    await expect(service.updateMeta('alice-id', 'attachment-id', { spoiler: true })).rejects.toBeInstanceOf(BadRequestException);
  });

  it('refuses to change somebody else’s attachment', async () => {
    const { service } = createService({ ...baseRow, messageId: null });
    await expect(service.updateMeta('bob-id', 'attachment-id', { spoiler: true })).rejects.toBeInstanceOf(ForbiddenException);
  });
});
