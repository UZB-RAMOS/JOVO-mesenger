import { z } from 'zod';

export const usernameSchema = z
  .string()
  .trim()
  .min(4, "Username kamida 4 ta belgidan iborat bo'lishi kerak")
  .max(32)
  .regex(/^[a-zA-Z][a-zA-Z0-9_]+$/, "Username harf bilan boshlanishi kerak");

export const passwordSchema = z
  .string()
  .min(8, "Parol kamida 8 ta belgidan iborat bo'lishi kerak")
  .max(128)
  .regex(/[A-Za-z]/, "Parolda kamida bitta harf bo'lishi kerak")
  .regex(/[0-9]/, "Parolda kamida bitta raqam bo'lishi kerak");

export const registerSchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
  username: usernameSchema.transform((value) => value.toLowerCase()),
  displayName: z.string().trim().min(2).max(64),
  password: passwordSchema,
});

export const verifySchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
  code: z.string().regex(/^\d{6}$/),
});

export const loginSchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
  password: z.string().min(1).max(128),
});

// Uzbekistan phone numbers: +998 followed by 9 digits (e.g. +998901234567).
export const uzPhoneSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[\s()-]/g, ''))
  .refine((value) => /^\+998\d{9}$/.test(value), "Telefon raqami +998 bilan boshlanib, 9 ta raqamdan iborat bo'lishi kerak");

export const phoneRegisterSchema = z.object({
  phone: uzPhoneSchema,
  username: usernameSchema.transform((value) => value.toLowerCase()),
  displayName: z.string().trim().min(2).max(64),
});

export const phoneRequestSchema = z.object({ phone: uzPhoneSchema });

export const phoneVerifySchema = z.object({
  phone: uzPhoneSchema,
  code: z.string().regex(/^\d{6}$/),
});

export type PhoneRegisterInput = z.infer<typeof phoneRegisterSchema>;
export type PhoneRequestInput = z.infer<typeof phoneRequestSchema>;
export type PhoneVerifyInput = z.infer<typeof phoneVerifySchema>;

export const createDirectChatSchema = z.object({ userId: z.uuid() });

export const createGroupSchema = z.object({
  title: z.string().trim().min(2, "Guruh nomi kamida 2 ta belgidan iborat bo'lishi kerak").max(128),
  memberIds: z.array(z.uuid()).min(1, "Kamida bitta a'zo tanlang").max(200),
});

export const addMembersSchema = z.object({
  memberIds: z.array(z.uuid()).min(1).max(100),
});

export const channelUsernameSchema = z
  .string()
  .trim()
  .min(4, 'Kanal manzili kamida 4 ta belgidan iborat bo‘lishi kerak')
  .max(32)
  .regex(/^[a-zA-Z][a-zA-Z0-9_]+$/, 'Harf bilan boshlanib, faqat harf/raqam/pastki chiziq bo‘lishi kerak')
  .transform((value) => value.toLowerCase());

export const createChannelSchema = z.object({
  title: z.string().trim().min(2, 'Kanal nomi kamida 2 ta belgidan iborat bo‘lishi kerak').max(128),
  username: channelUsernameSchema.optional(),
});

export type CreateChannelInput = z.infer<typeof createChannelSchema>;

export type ChannelDiscoveryDto = {
  id: string;
  title: string;
  username: string | null;
  avatarUrl: string | null;
  memberCount: number;
  isSubscribed: boolean;
};

export type CreateGroupInput = z.infer<typeof createGroupSchema>;
export type GroupRole = 'OWNER' | 'ADMIN' | 'MEMBER' | 'SUBSCRIBER';
export type GroupMemberDto = { userId: string; role: GroupRole; user: PublicUser };

export const messageContentSchema = z
  .string()
  .trim()
  .min(1, "Xabar bo'sh bo'lishi mumkin emas")
  .max(4096, "Xabar 4096 belgidan oshmasligi kerak");

// Upload constraints (shared between client validation and server enforcement).
export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB
export const ALLOWED_IMAGE_MIME = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'] as const;
export const ALLOWED_FILE_MIME = [
  'application/pdf',
  'text/plain',
  'application/zip',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'audio/mpeg',
  'audio/ogg',
  'audio/webm',
  'video/mp4',
  'video/webm',
] as const;

export const sendMessageSchema = z
  .object({
    clientMessageId: z.uuid(),
    content: z.string().trim().max(4096).optional().default(''),
    replyToId: z.uuid().optional(),
    attachmentIds: z.array(z.uuid()).max(10).optional(),
    /** Render the caption above the media instead of below it. */
    captionAbove: z.boolean().optional().default(false),
  })
  .refine((value) => value.content.length > 0 || (value.attachmentIds?.length ?? 0) > 0, {
    message: "Xabar matni yoki biriktirma bo'lishi kerak",
  });

export const editMessageSchema = z.object({ content: messageContentSchema });

export const messageReactionSchema = z.object({
  emoji: z.string().trim().min(1, 'Reaksiya bo‘sh bo‘lishi mumkin emas').max(32),
});

export const markReadSchema = z.object({ messageId: z.uuid() });

export const forwardMessageSchema = z.object({
  messageId: z.uuid(),
  toChatId: z.uuid(),
});
export type ForwardMessageInput = z.infer<typeof forwardMessageSchema>;

export type SearchResultDto = {
  messageId: string;
  chatId: string;
  chatTitle: string;
  chatType: string;
  content: string;
  sender: PublicUser;
  createdAt: string;
};

export type PinnedMessageDto = {
  id: string;
  messageId: string;
  content: string;
  sender: PublicUser;
  createdAt: string;
};

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type SendMessageInput = z.infer<typeof sendMessageSchema>;

export type PublicUser = {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  bio?: string | null;
};

export type AttachmentKind = 'IMAGE' | 'VIDEO' | 'AUDIO' | 'FILE';

export type AttachmentDto = {
  id: string;
  kind: AttachmentKind;
  fileName: string;
  mimeType: string;
  size: number;
  width: number | null;
  height: number | null;
  url: string;
  /** Voice message / round video / GIF marker — see MEDIA_ROLES. */
  mediaRole: MediaRole;
  durationMs: number | null;
  /** 5-bit peaks (0–31) for a voice message, like `documentAttributeAudio.waveform`. */
  waveform: number[] | null;
  spoiler: boolean;
  ttlSeconds: number | null;
  viewOnce: boolean;
  /** Set once somebody other than the uploader has opened it. */
  viewedAt: string | null;
  /** When the file will be (or was) removed from storage. */
  expiresAt: string | null;
  destroyed: boolean;
  trimStartMs: number | null;
  trimEndMs: number | null;
  mutedAudio: boolean;
  /** Poster frame chosen in the video editor. */
  coverUrl: string | null;
};

export type MessageDto = {
  id: string;
  clientMessageId: string;
  chatId: string;
  senderId: string;
  content: string;
  createdAt: string;
  editedAt: string | null;
  deletedAt: string | null;
  forwardedFrom: string | null;
  captionAbove: boolean;
  sender: PublicUser;
  replyTo: {
    id: string;
    content: string;
    sender: PublicUser;
  } | null;
  reactions: Array<{
    emoji: string;
    count: number;
    userIds: string[];
  }>;
  attachments: AttachmentDto[];
};

export type ChatSummary = {
  id: string;
  type: string;
  title: string;
  username: string | null;
  avatarUrl: string | null;
  peer: PublicUser | null;
  memberCount: number;
  lastMessage: MessageDto | null;
  unreadCount: number;
  updatedAt: string;
};

// ---------------------------------------------------------------------------
// Media creation & editing (M37)
// ---------------------------------------------------------------------------

/**
 * Attachment roles. Telegram's API does not use a single "role" field — it
 * distinguishes a voice message, a round video and an animation (GIF) through
 * document attribute flags: `documentAttributeAudio.voice`,
 * `documentAttributeVideo.round_message` and `documentAttributeAnimated`.
 * JOVO collapses those three flags into one role column.
 * COVER marks a frame uploaded as another attachment's poster, so it is never
 * rendered as an attachment of its own.
 */
export const MEDIA_ROLES = ['PLAIN', 'VOICE', 'VIDEO_NOTE', 'ANIMATION', 'COVER'] as const;
export type MediaRole = (typeof MEDIA_ROLES)[number];

/** Self-destruct timers offered in the UI (seconds after the first view). */
export const MEDIA_TTL_OPTIONS = [5, 10, 60] as const;
/** A view-once attachment is destroyed this many seconds after it is opened. */
export const VIEW_ONCE_GRACE_SECONDS = 30;
/** Voice/round-video RECORDING caps (what this app is willing to record). */
export const MAX_VOICE_MS = 10 * 60 * 1000;
export const MAX_VIDEO_NOTE_MS = 60 * 1000;
/**
 * Upper bound for stored media metadata (duration and the trim window).
 * Deliberately far larger than the recording caps: an attached file can be a
 * long video or audio track, and clamping its metadata to the recorder's limit
 * would both lie about the duration and make a trim past that point fail
 * validation.
 */
export const MAX_MEDIA_MS = 6 * 60 * 60 * 1000;
/** Waveform peaks stored per voice message; each peak is a 5-bit value (0–31). */
export const WAVEFORM_PEAKS = 48;
export const WAVEFORM_MAX_VALUE = 31;

const optionalInt = (max: number) =>
  z.preprocess(
    (value) => (value === '' || value === null || value === undefined ? undefined : Number(value)),
    z.number().int().min(0).max(max).optional(),
  );

const optionalBool = z.preprocess(
  (value) => (value === '' || value === null || value === undefined ? undefined : value === true || value === 'true' || value === '1'),
  z.boolean().optional(),
);

/** Waveform arrives as JSON (multipart fields are strings). */
const waveformField = z.preprocess(
  (value) => {
    if (value === '' || value === null || value === undefined) return undefined;
    if (typeof value !== 'string') return value;
    try {
      return JSON.parse(value);
    } catch {
      return 'invalid';
    }
  },
  z.array(z.number().int().min(0).max(WAVEFORM_MAX_VALUE)).max(WAVEFORM_PEAKS).optional(),
);

/** Metadata a client may attach to an upload, or change while it is unsent. */
export const uploadMetaSchema = z
  .object({
    mediaRole: z.enum(MEDIA_ROLES).optional(),
    durationMs: optionalInt(MAX_MEDIA_MS),
    width: optionalInt(10_000),
    height: optionalInt(10_000),
    waveform: waveformField,
    spoiler: optionalBool,
    ttlSeconds: z.preprocess(
      (value) => (value === '' || value === null || value === undefined ? undefined : Number(value)),
      // 0 clears the timer; the other values are MEDIA_TTL_OPTIONS.
      z.union([z.literal(0), z.literal(5), z.literal(10), z.literal(60)]).optional(),
    ),
    viewOnce: optionalBool,
    trimStartMs: optionalInt(MAX_MEDIA_MS),
    trimEndMs: optionalInt(MAX_MEDIA_MS),
    mutedAudio: optionalBool,
    coverId: z.uuid().optional(),
  })
  .refine(
    (value) => value.trimStartMs === undefined || value.trimEndMs === undefined || value.trimEndMs > value.trimStartMs,
    { message: 'Qirqish oxiri boshidan keyin bo‘lishi kerak' },
  );

export type UploadMetaInput = z.infer<typeof uploadMetaSchema>;
