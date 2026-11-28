import {
  BadRequestException,
  ForbiddenException,
  GoneException,
  Inject,
  Injectable,
  NotFoundException,
  PayloadTooLargeException,
  UnsupportedMediaTypeException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { ReadStream } from 'node:fs';
import {
  ALLOWED_FILE_MIME,
  ALLOWED_IMAGE_MIME,
  MAX_UPLOAD_BYTES,
  uploadMetaSchema,
  type AttachmentDto,
  type UploadMetaInput,
} from '@jovo/shared';
import { attachmentExpiry, mapAttachment, type AttachmentRow } from './attachment.mapper';
import { PrismaService } from '../prisma.service';
import { StorageService } from '../storage/storage.service';

export interface UploadedFileLike {
  buffer: Buffer;
  originalname: string;
  mimetype: string;
  size: number;
}

const ALLOWED_MIME = new Set<string>([...ALLOWED_IMAGE_MIME, ...ALLOWED_FILE_MIME]);

@Injectable()
export class UploadsService {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(StorageService) private readonly storage: StorageService,
  ) {}

  private kindFor(mime: string): 'IMAGE' | 'VIDEO' | 'AUDIO' | 'FILE' {
    if (mime.startsWith('image/')) return 'IMAGE';
    if (mime.startsWith('video/')) return 'VIDEO';
    if (mime.startsWith('audio/')) return 'AUDIO';
    return 'FILE';
  }

  /** Lightweight magic-byte check so a declared image MIME can't be spoofed. */
  private imageBytesMatch(mime: string, buf: Buffer): boolean {
    if (buf.length < 12) return false;
    if (mime === 'image/jpeg') return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    if (mime === 'image/png') return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    if (mime === 'image/gif') return buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38;
    if (mime === 'image/webp') return buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP';
    return false;
  }

  private expiryFor(row: Pick<AttachmentRow, 'viewedAt' | 'ttlSeconds' | 'viewOnce'>): Date | null {
    return attachmentExpiry(row);
  }

  map(row: AttachmentRow): AttachmentDto {
    return mapAttachment(row, this.storage);
  }

  /** Turns validated metadata into a Prisma data patch. */
  private metaData(meta: UploadMetaInput) {
    return {
      ...(meta.mediaRole !== undefined ? { mediaRole: meta.mediaRole } : {}),
      ...(meta.durationMs !== undefined ? { durationMs: meta.durationMs } : {}),
      ...(meta.width !== undefined ? { width: meta.width } : {}),
      ...(meta.height !== undefined ? { height: meta.height } : {}),
      ...(meta.waveform !== undefined ? { waveform: JSON.stringify(meta.waveform) } : {}),
      ...(meta.spoiler !== undefined ? { spoiler: meta.spoiler } : {}),
      // 0 means 'no timer', stored as NULL.
      ...(meta.ttlSeconds !== undefined ? { ttlSeconds: meta.ttlSeconds === 0 ? null : meta.ttlSeconds } : {}),
      ...(meta.viewOnce !== undefined ? { viewOnce: meta.viewOnce } : {}),
      ...(meta.trimStartMs !== undefined ? { trimStartMs: meta.trimStartMs } : {}),
      ...(meta.trimEndMs !== undefined ? { trimEndMs: meta.trimEndMs } : {}),
      ...(meta.mutedAudio !== undefined ? { mutedAudio: meta.mutedAudio } : {}),
      ...(meta.coverId !== undefined ? { coverId: meta.coverId } : {}),
    };
  }

  async create(userId: string, file: UploadedFileLike, rawMeta: unknown = {}): Promise<AttachmentDto> {
    if (!file?.buffer?.length) throw new BadRequestException('Bo‘sh fayl');
    if (file.size > MAX_UPLOAD_BYTES) throw new PayloadTooLargeException('Fayl hajmi 25 MB dan oshmasligi kerak');
    const mime = file.mimetype;
    if (!ALLOWED_MIME.has(mime)) throw new UnsupportedMediaTypeException('Bu fayl turi qo‘llab-quvvatlanmaydi');
    if (mime.startsWith('image/') && !this.imageBytesMatch(mime, file.buffer)) {
      throw new BadRequestException('Fayl mazmuni e’lon qilingan turga mos emas');
    }
    const meta = uploadMetaSchema.parse(rawMeta);
    if (meta.coverId) await this.assertOwnUnsent(userId, meta.coverId);
    const id = randomUUID();
    await this.storage.save(id, file.buffer);
    const row = await this.prisma.messageAttachment.create({
      data: {
        id,
        uploaderId: userId,
        kind: this.kindFor(mime),
        storageKey: id,
        fileName: (file.originalname || 'fayl').slice(0, 255),
        mimeType: mime,
        size: file.size,
        ...this.metaData(meta),
      },
    });
    return this.map(row);
  }

  private async assertOwnUnsent(userId: string, id: string) {
    const row = await this.prisma.messageAttachment.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('Biriktirma topilmadi');
    if (row.uploaderId !== userId) throw new ForbiddenException('Bu biriktirma sizga tegishli emas');
    if (row.messageId) throw new BadRequestException('Yuborilgan biriktirmani o‘zgartirib bo‘lmaydi');
    return row;
  }

  /**
   * Changes metadata on an attachment that has not been sent yet — this is how
   * the spoiler toggle, the self-destruct timer and the trim/mute/cover result
   * of the video editor reach the server.
   */
  async updateMeta(userId: string, id: string, rawMeta: unknown): Promise<AttachmentDto> {
    await this.assertOwnUnsent(userId, id);
    const meta = uploadMetaSchema.parse(rawMeta);
    if (meta.coverId) await this.assertOwnUnsent(userId, meta.coverId);
    const row = await this.prisma.messageAttachment.update({ where: { id }, data: this.metaData(meta) });
    return this.map(row);
  }

  /** Readers of a self-destructing attachment must be members of its chat. */
  private async assertCanRead(userId: string, id: string) {
    const row = await this.prisma.messageAttachment.findUnique({
      where: { id },
      include: { message: { select: { chatId: true, senderId: true } } },
    });
    if (!row) throw new NotFoundException('Biriktirma topilmadi');
    if (row.uploaderId === userId) return row;
    if (!row.message) throw new ForbiddenException('Biriktirma hali yuborilmagan');
    const membership = await this.prisma.chatMember.findUnique({
      where: { chatId_userId: { chatId: row.message.chatId, userId } },
      select: { leftAt: true },
    });
    if (!membership || membership.leftAt) throw new ForbiddenException('Bu suhbat a’zosi emassiz');
    return row;
  }

  /**
   * Opens a self-destructing attachment. The uploader may look at their own
   * media without consuming it; anybody else starts the timer.
   */
  async markViewed(userId: string, id: string): Promise<AttachmentDto> {
    const row = await this.assertCanRead(userId, id);
    if (row.destroyedAt) throw new GoneException('Bu media o‘z-o‘zini o‘chirgan');
    const consumes = row.uploaderId !== userId && (row.viewOnce || row.ttlSeconds !== null);
    if (!consumes || row.viewedAt) return this.map(row);
    const updated = await this.prisma.messageAttachment.update({ where: { id }, data: { viewedAt: new Date() } });
    return this.map(updated);
  }

  /** Destroys the bytes now — called when the viewer closes view-once media. */
  async destroy(userId: string, id: string): Promise<AttachmentDto> {
    const row = await this.assertCanRead(userId, id);
    if (!row.viewOnce && row.ttlSeconds === null) {
      throw new BadRequestException('Bu media o‘z-o‘zini o‘chirmaydi');
    }
    if (row.uploaderId === userId) throw new ForbiddenException('Yuboruvchi o‘z mediasini bu yo‘l bilan o‘chirmaydi');
    const destroyed = await this.destroyRow(row);
    return this.map(destroyed);
  }

  private async destroyRow(row: { id: string; storageKey: string; destroyedAt: Date | null }) {
    if (!row.destroyedAt) await this.storage.remove(row.storageKey);
    return this.prisma.messageAttachment.update({
      where: { id: row.id },
      data: { destroyedAt: row.destroyedAt ?? new Date() },
    });
  }

  async serve(
    id: string,
    exp: number,
    sig: string,
  ): Promise<{ stream: ReadStream; mimeType: string; fileName: string }> {
    if (!id || !sig || !this.storage.verifySignature(id, exp, sig)) {
      throw new ForbiddenException('Imzo yaroqsiz yoki muddati o‘tgan');
    }
    const row = await this.prisma.messageAttachment.findUnique({ where: { id } });
    if (!row) throw new NotFoundException('Biriktirma topilmadi');
    if (row.destroyedAt) throw new GoneException('Bu media o‘z-o‘zini o‘chirgan');
    // Lazy enforcement: a signed URL issued before the timer ran out must not
    // outlive it, and no background job is needed for the file to disappear.
    const expiresAt = this.expiryFor(row);
    if (expiresAt && expiresAt.getTime() <= Date.now()) {
      await this.destroyRow(row);
      throw new GoneException('Bu media o‘z-o‘zini o‘chirgan');
    }
    return { stream: this.storage.readStream(row.storageKey), mimeType: row.mimeType, fileName: row.fileName };
  }
}
