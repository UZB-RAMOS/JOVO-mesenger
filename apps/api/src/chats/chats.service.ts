import { BadRequestException, ConflictException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Prisma } from '../generated/prisma/client';
import {
  addMembersSchema,
  createChannelSchema,
  createDirectChatSchema,
  createGroupSchema,
  editMessageSchema,
  forwardMessageSchema,
  markReadSchema,
  messageReactionSchema,
  sendMessageSchema,
  type AttachmentDto,
  type ChannelDiscoveryDto,
  type GroupMemberDto,
  type MessageDto,
  type PinnedMessageDto,
  type SearchResultDto,
} from '@jovo/shared';
import { PrismaService } from '../prisma.service';
import { mapAttachment, type AttachmentRow } from '../uploads/attachment.mapper';
import { StorageService } from '../storage/storage.service';
import { canonicalDirectKey } from './chats.utils';

const messageInclude = {
  sender: { include: { profile: true } },
  replyTo: { include: { sender: { include: { profile: true } } } },
  reactions: { select: { emoji: true, userId: true } },
  attachments: true,
} as const;

@Injectable()
export class ChatsService {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(StorageService) private readonly storage: StorageService,
  ) {}

  mapMessage(message: any): MessageDto {
    const reactionMap = new Map<string, string[]>();
    for (const reaction of message.reactions ?? []) {
      const users = reactionMap.get(reaction.emoji) ?? [];
      users.push(reaction.userId);
      reactionMap.set(reaction.emoji, users);
    }
    return {
      id: message.id,
      clientMessageId: message.clientMessageId,
      chatId: message.chatId,
      senderId: message.senderId,
      content: message.deletedAt ? 'Xabar o‘chirildi' : message.content,
      createdAt: message.createdAt.toISOString(),
      editedAt: message.editedAt?.toISOString() ?? null,
      deletedAt: message.deletedAt?.toISOString() ?? null,
      forwardedFrom: message.deletedAt ? null : message.forwardedFrom ?? null,
      captionAbove: Boolean(message.captionAbove),
      sender: {
        id: message.sender.id,
        username: message.sender.username,
        displayName: message.sender.profile?.displayName ?? message.sender.username,
        avatarUrl: message.sender.profile?.avatarUrl ?? null,
      },
      replyTo: message.replyTo
        ? {
            id: message.replyTo.id,
            content: message.replyTo.deletedAt ? 'Xabar o‘chirildi' : message.replyTo.content,
            sender: {
              id: message.replyTo.sender.id,
              username: message.replyTo.sender.username,
              displayName: message.replyTo.sender.profile?.displayName ?? message.replyTo.sender.username,
              avatarUrl: message.replyTo.sender.profile?.avatarUrl ?? null,
            },
          }
        : null,
      reactions: [...reactionMap.entries()].map(([emoji, userIds]) => ({ emoji, count: userIds.length, userIds })),
      // A COVER row is another attachment's poster frame, never a bubble of its own.
      attachments: message.deletedAt
        ? []
        : (message.attachments ?? [])
            .filter((a: AttachmentRow) => a.mediaRole !== 'COVER')
            .map((a: AttachmentRow): AttachmentDto => mapAttachment(a, this.storage)),
    };
  }

  async memberChatIds(userId: string) {
    const memberships = await this.prisma.chatMember.findMany({
      where: { userId, leftAt: null },
      select: { chatId: true },
    });
    return memberships.map((item) => item.chatId);
  }

  async assertMember(chatId: string, userId: string) {
    const member = await this.prisma.chatMember.findUnique({
      where: { chatId_userId: { chatId, userId } },
      include: { chat: true },
    });
    if (!member || member.leftAt || member.chat.deletedAt) {
      throw new ForbiddenException("Bu chatga kirish huquqi yo'q");
    }
    return member;
  }

  async directChatPeer(chatId: string, userId: string) {
    const membership = await this.assertMember(chatId, userId);
    if (membership.chat.type !== 'DIRECT') throw new ForbiddenException('Hozircha faqat bevosita chatlarda qo‘ng‘iroq qilish mumkin');
    const peer = await this.prisma.chatMember.findFirst({
      where: { chatId, userId: { not: userId }, leftAt: null },
      select: { userId: true },
    });
    if (!peer) throw new NotFoundException('Suhbatdosh topilmadi');
    await this.assertNotBlocked(userId, peer.userId);
    return peer.userId;
  }

  private async assertNotBlocked(firstId: string, secondId: string) {
    const block = await this.prisma.userBlock.findFirst({
      where: {
        OR: [
          { ownerId: firstId, blockedId: secondId },
          { ownerId: secondId, blockedId: firstId },
        ],
      },
      select: { id: true },
    });
    if (block) throw new ForbiddenException('Bloklangan foydalanuvchi bilan yozishib bo‘lmaydi');
  }

  async createDirect(userId: string, raw: unknown) {
    const { userId: peerId } = createDirectChatSchema.parse(raw);
    if (peerId === userId) throw new ForbiddenException("O'zingiz bilan bevosita chat ochib bo'lmaydi");
    const peer = await this.prisma.user.findUnique({
      where: { id: peerId },
      include: { privacy: true },
    });
    if (!peer || peer.deletedAt) throw new NotFoundException('Foydalanuvchi topilmadi');
    if (peer.privacy && !peer.privacy.allowDirectMessage) {
      throw new ForbiddenException('Foydalanuvchi yangi bevosita chatlarni cheklagan');
    }
    await this.assertNotBlocked(userId, peerId);
    const directKey = canonicalDirectKey(userId, peerId);
    const chat = await this.prisma.chat.upsert({
      where: { directKey },
      update: {},
      create: {
        type: 'DIRECT',
        directKey,
        members: {
          create: [
            { userId, role: 'MEMBER' },
            { userId: peerId, role: 'MEMBER' },
          ],
        },
      },
    });
    return this.get(chat.id, userId);
  }

  async createGroup(userId: string, raw: unknown) {
    const input = createGroupSchema.parse(raw);
    const memberIds = [...new Set(input.memberIds)].filter((id) => id !== userId);
    const users = await this.prisma.user.findMany({
      where: { id: { in: memberIds }, deletedAt: null },
      select: { id: true },
    });
    const validIds = users.map((u) => u.id);
    const chat = await this.prisma.chat.create({
      data: {
        type: 'GROUP',
        title: input.title,
        members: {
          create: [
            { userId, role: 'OWNER' },
            ...validIds.map((id) => ({ userId: id, role: 'MEMBER' as const })),
          ],
        },
      },
      select: { id: true },
    });
    return { id: chat.id, memberIds: [userId, ...validIds] };
  }

  async createChannel(userId: string, raw: unknown) {
    const input = createChannelSchema.parse(raw);
    if (input.username) {
      const taken = await this.prisma.chat.findUnique({ where: { username: input.username }, select: { id: true } });
      if (taken) throw new ConflictException('Bu kanal manzili allaqachon band');
    }
    const chat = await this.prisma.chat.create({
      data: {
        type: 'CHANNEL',
        title: input.title,
        username: input.username ?? null,
        members: { create: [{ userId, role: 'OWNER' }] },
      },
      select: { id: true },
    });
    return { id: chat.id };
  }

  async subscribe(userId: string, chatId: string) {
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
      select: { type: true, deletedAt: true, username: true },
    });
    if (!chat || chat.deletedAt || chat.type !== 'CHANNEL') throw new NotFoundException('Kanal topilmadi');
    // Only channels with a username are public (that is what discoverChannels
    // lists). A private channel must not be joinable by guessing its id —
    // its members were added when it was created.
    if (!chat.username) {
      const member = await this.prisma.chatMember.findUnique({ where: { chatId_userId: { chatId, userId } } });
      if (!member || member.leftAt) throw new ForbiddenException('Bu kanal yopiq — taklif orqali qoʻshilinadi');
    }
    await this.prisma.chatMember.upsert({
      where: { chatId_userId: { chatId, userId } },
      create: { chatId, userId, role: 'SUBSCRIBER' },
      update: { leftAt: null },
    });
    return { subscribed: true };
  }

  async unsubscribe(userId: string, chatId: string) {
    const member = await this.prisma.chatMember.findUnique({ where: { chatId_userId: { chatId, userId } } });
    if (!member || member.leftAt) throw new NotFoundException('Obuna topilmadi');
    if (member.role === 'OWNER') throw new ForbiddenException('Kanal egasi obunani bekor qila olmaydi');
    await this.prisma.chatMember.update({ where: { chatId_userId: { chatId, userId } }, data: { leftAt: new Date() } });
    return { subscribed: false };
  }

  async discoverChannels(userId: string, search: string): Promise<ChannelDiscoveryDto[]> {
    const term = search.trim();
    if (term.length < 2) return [];
    const channels = await this.prisma.chat.findMany({
      where: {
        type: 'CHANNEL',
        deletedAt: null,
        username: { not: null },
        OR: [
          { title: { contains: term, mode: 'insensitive' } },
          { username: { contains: term.replace(/^@/, '').toLowerCase() } },
        ],
      },
      include: {
        members: { where: { leftAt: null }, select: { userId: true, role: true } },
      },
      take: 25,
    });
    return channels.map((c) => ({
      id: c.id,
      title: c.title ?? c.username ?? 'Kanal',
      username: c.username,
      avatarUrl: c.avatarUrl,
      memberCount: c.members.length,
      isSubscribed: c.members.some((m) => m.userId === userId),
    }));
  }

  async searchMessages(userId: string, q: string): Promise<SearchResultDto[]> {
    const term = q.trim();
    if (term.length < 2) return [];
    const chatIds = await this.memberChatIds(userId);
    if (chatIds.length === 0) return [];
    const messages = await this.prisma.message.findMany({
      where: {
        chatId: { in: chatIds },
        deletedAt: null,
        deleteScope: { not: 'FOR_SENDER' },
        content: { contains: term, mode: 'insensitive' },
      },
      include: {
        sender: { include: { profile: true } },
        chat: {
          include: {
            members: { where: { userId: { not: userId }, leftAt: null }, include: { user: { include: { profile: true } } }, take: 1 },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 30,
    });
    return messages.map((m) => {
      const peer = m.chat.members[0]?.user;
      const chatTitle =
        m.chat.type === 'SAVED'
          ? 'Saqlangan xabarlar'
          : m.chat.type === 'DIRECT'
            ? peer?.profile?.displayName ?? peer?.username ?? 'Bevosita suhbat'
            : m.chat.title ?? 'Chat';
      return {
        messageId: m.id,
        chatId: m.chatId,
        chatTitle,
        chatType: m.chat.type,
        content: m.content,
        sender: {
          id: m.sender.id,
          username: m.sender.username,
          displayName: m.sender.profile?.displayName ?? m.sender.username,
          avatarUrl: m.sender.profile?.avatarUrl ?? null,
        },
        createdAt: m.createdAt.toISOString(),
      };
    });
  }

  async getOrCreateSaved(userId: string) {
    const existing = await this.prisma.chat.findFirst({
      where: { type: 'SAVED', members: { some: { userId } } },
      select: { id: true },
    });
    if (existing) return this.get(existing.id, userId);
    const chat = await this.prisma.chat.create({
      data: {
        type: 'SAVED',
        title: 'Saqlangan xabarlar',
        members: { create: [{ userId, role: 'OWNER' }] },
      },
      select: { id: true },
    });
    return this.get(chat.id, userId);
  }

  async groupMembers(chatId: string, userId: string): Promise<GroupMemberDto[]> {
    const membership = await this.assertMember(chatId, userId);
    if (membership.chat.type === 'DIRECT') throw new ForbiddenException('Bu chat guruh emas');
    const members = await this.prisma.chatMember.findMany({
      where: { chatId, leftAt: null },
      include: { user: { include: { profile: true } } },
      orderBy: [{ role: 'asc' }, { joinedAt: 'asc' }],
    });
    return members.map((m) => ({
      userId: m.userId,
      role: m.role as GroupMemberDto['role'],
      user: {
        id: m.user.id,
        username: m.user.username,
        displayName: m.user.profile?.displayName ?? m.user.username,
        avatarUrl: m.user.profile?.avatarUrl ?? null,
      },
    }));
  }

  async addMembers(chatId: string, userId: string, raw: unknown) {
    const { memberIds } = addMembersSchema.parse(raw);
    const membership = await this.assertMember(chatId, userId);
    if (membership.chat.type !== 'GROUP') throw new ForbiddenException('Faqat guruhga a’zo qo‘shiladi');
    if (membership.role !== 'OWNER' && membership.role !== 'ADMIN') {
      throw new ForbiddenException('Faqat adminlar a’zo qo‘sha oladi');
    }
    const ids = [...new Set(memberIds)].filter((id) => id !== userId);
    const users = await this.prisma.user.findMany({ where: { id: { in: ids }, deletedAt: null }, select: { id: true } });
    const added: string[] = [];
    for (const u of users) {
      await this.prisma.chatMember.upsert({
        where: { chatId_userId: { chatId, userId: u.id } },
        create: { chatId, userId: u.id, role: 'MEMBER' },
        update: { leftAt: null },
      });
      added.push(u.id);
    }
    return { added };
  }

  async removeMember(chatId: string, actorId: string, targetId: string) {
    const membership = await this.assertMember(chatId, actorId);
    if (membership.chat.type !== 'GROUP') throw new ForbiddenException('Bu chat guruh emas');
    const isSelf = actorId === targetId;
    const target = await this.prisma.chatMember.findUnique({ where: { chatId_userId: { chatId, userId: targetId } } });
    if (!target || target.leftAt) throw new NotFoundException('A’zo topilmadi');
    if (!isSelf) {
      if (membership.role !== 'OWNER' && membership.role !== 'ADMIN') throw new ForbiddenException('Ruxsat yo‘q');
      if (target.role === 'OWNER') throw new ForbiddenException('Guruh egasini chiqarib bo‘lmaydi');
    }
    await this.prisma.chatMember.update({
      where: { chatId_userId: { chatId, userId: targetId } },
      data: { leftAt: new Date() },
    });
    return { removed: targetId };
  }

  async list(userId: string) {
    const chats = await this.prisma.chat.findMany({
      where: { members: { some: { userId, leftAt: null } }, deletedAt: null },
      include: {
        members: {
          where: { userId: { not: userId }, leftAt: null },
          include: { user: { include: { profile: true } } },
        },
        messages: { where: { deletedAt: null }, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }], take: 1, include: messageInclude },
        readCursors: { where: { userId }, take: 1 },
      },
      orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }],
      take: 100,
    });

    // Sequential (not Promise.all): the PGlite dev socket drops connections
    // under a fan-out of parallel count queries. One at a time is robust and
    // fast enough for the bounded (<=100) chat page.
    const summaries = [];
    for (const chat of chats) {
      const peer = chat.members[0]?.user;
      const cursor = chat.readCursors[0];
      const unreadCount = await this.prisma.message.count({
        where: {
          chatId: chat.id,
          senderId: { not: userId },
          deletedAt: null,
          ...(cursor ? { createdAt: { gt: cursor.readAt } } : {}),
        },
      });
      const isDirect = chat.type === 'DIRECT';
      summaries.push({
        id: chat.id,
        type: chat.type,
        username: chat.username ?? null,
        title: chat.type === 'SAVED' ? 'Saqlangan xabarlar' : chat.title ?? peer?.profile?.displayName ?? peer?.username ?? 'Chat',
        avatarUrl: chat.avatarUrl ?? (isDirect ? peer?.profile?.avatarUrl ?? null : null),
        peer: isDirect && peer
          ? {
              id: peer.id,
              username: peer.username,
              displayName: peer.profile?.displayName ?? peer.username,
              avatarUrl: peer.profile?.avatarUrl ?? null,
            }
          : null,
        memberCount: chat.members.length + 1,
        lastMessage: chat.messages[0] ? this.mapMessage(chat.messages[0]) : null,
        unreadCount,
        updatedAt: chat.updatedAt.toISOString(),
      });
    }
    return summaries;
  }

  async get(chatId: string, userId: string) {
    const membership = await this.assertMember(chatId, userId);
    const chat = await this.prisma.chat.findUnique({
      where: { id: chatId },
      include: {
        members: {
          where: { userId: { not: userId }, leftAt: null },
          include: { user: { include: { profile: true } } },
        },
        drafts: { where: { userId }, take: 1 },
      },
    });
    if (!chat) throw new NotFoundException('Chat topilmadi');
    const isDirect = chat.type === 'DIRECT';
    const peer = chat.members[0]?.user;
    const canPost = chat.type !== 'CHANNEL' || membership.role === 'OWNER' || membership.role === 'ADMIN';
    return {
      id: chat.id,
      type: chat.type,
      username: chat.username ?? null,
      canPost,
      title: chat.type === 'SAVED' ? 'Saqlangan xabarlar' : chat.title ?? peer?.profile?.displayName ?? peer?.username ?? 'Chat',
      avatarUrl: chat.avatarUrl ?? (isDirect ? peer?.profile?.avatarUrl ?? null : null),
      peer: isDirect && peer
        ? {
            id: peer.id,
            username: peer.username,
            displayName: peer.profile?.displayName ?? peer.username,
            avatarUrl: peer.profile?.avatarUrl ?? null,
          }
        : null,
      memberCount: chat.members.length + 1,
      draft: chat.drafts[0]
        ? { content: chat.drafts[0].content, updatedAt: chat.drafts[0].updatedAt.toISOString() }
        : null,
    };
  }

  async messages(chatId: string, userId: string, cursor?: string, limitRaw?: string) {
    await this.assertMember(chatId, userId);
    const limit = Math.min(Math.max(Number(limitRaw) || 40, 1), 100);
    const rows = await this.prisma.message.findMany({
      where: { chatId, deleteScope: { not: 'FOR_SENDER' } },
      include: messageInclude,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      take: limit + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    });
    const hasMore = rows.length > limit;
    const page = rows.slice(0, limit);
    return {
      items: page.reverse().map((message) => this.mapMessage(message)),
      nextCursor: hasMore ? page.at(-1)?.id ?? null : null,
    };
  }

  async send(userId: string, chatId: string, raw: unknown) {
    const input = sendMessageSchema.parse(raw);
    const membership = await this.assertMember(chatId, userId);
    if (membership.chat.type === 'CHANNEL' && membership.role !== 'OWNER' && membership.role !== 'ADMIN') {
      throw new ForbiddenException('Faqat kanal adminlari post joylaydi');
    }
    if (membership.chat.type === 'DIRECT') {
      const peer = await this.prisma.chatMember.findFirst({
        where: { chatId, userId: { not: userId }, leftAt: null },
        select: { userId: true },
      });
      if (peer) await this.assertNotBlocked(userId, peer.userId);
    }
    if (input.replyToId) {
      const reply = await this.prisma.message.findFirst({ where: { id: input.replyToId, chatId } });
      if (!reply) throw new NotFoundException('Javob berilayotgan xabar topilmadi');
    }
    try {
      const message = await this.prisma.$transaction(async (tx) => {
        const created = await tx.message.create({
          data: {
            chatId,
            senderId: userId,
            clientMessageId: input.clientMessageId,
            content: input.content,
            replyToId: input.replyToId ?? null,
            captionAbove: input.captionAbove && (input.attachmentIds?.length ?? 0) > 0,
          },
        });
        if (input.attachmentIds?.length) {
          const rows = await tx.messageAttachment.findMany({
            where: { id: { in: input.attachmentIds }, uploaderId: userId, messageId: null },
            select: { id: true, coverId: true },
          });
          if (rows.length !== input.attachmentIds.length) {
            throw new BadRequestException('Biriktirma yaroqsiz yoki allaqachon ishlatilgan');
          }
          // Poster frames picked in the video editor travel with their video.
          const coverIds = rows.map((row) => row.coverId).filter((id): id is string => Boolean(id));
          await tx.messageAttachment.updateMany({
            where: { id: { in: [...input.attachmentIds, ...coverIds] }, uploaderId: userId },
            data: { messageId: created.id },
          });
        }
        await tx.chat.update({ where: { id: chatId }, data: { updatedAt: new Date() } });
        const full = await tx.message.findUnique({ where: { id: created.id }, include: messageInclude });
        return full!;
      });
      return this.mapMessage(message);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        const existing = await this.prisma.message.findUnique({
          where: { senderId_clientMessageId: { senderId: userId, clientMessageId: input.clientMessageId } },
          include: messageInclude,
        });
        if (existing) return this.mapMessage(existing);
      }
      throw error;
    }
  }

  async edit(userId: string, messageId: string, raw: unknown) {
    const { content } = editMessageSchema.parse(raw);
    const existing = await this.prisma.message.findUnique({ where: { id: messageId } });
    if (!existing) throw new NotFoundException('Xabar topilmadi');
    await this.assertMember(existing.chatId, userId);
    if (existing.senderId !== userId) throw new ForbiddenException('Faqat o‘zingiz yuborgan xabarni tahrirlashingiz mumkin');
    if (existing.deletedAt) throw new ForbiddenException('O‘chirilgan xabarni tahrirlab bo‘lmaydi');
    const message = await this.prisma.message.update({
      where: { id: messageId },
      data: { content, editedAt: new Date() },
      include: messageInclude,
    });
    return this.mapMessage(message);
  }

  async deleteForEveryone(userId: string, messageId: string) {
    const existing = await this.prisma.message.findUnique({ where: { id: messageId } });
    if (!existing) throw new NotFoundException('Xabar topilmadi');
    await this.assertMember(existing.chatId, userId);
    if (existing.senderId !== userId) throw new ForbiddenException('Faqat o‘zingiz yuborgan xabarni o‘chirishingiz mumkin');
    const message = await this.prisma.message.update({
      where: { id: messageId },
      data: { content: '', deletedAt: existing.deletedAt ?? new Date(), deleteScope: 'FOR_EVERYONE' },
      include: messageInclude,
    });
    return this.mapMessage(message);
  }

  async addReaction(userId: string, messageId: string, raw: unknown) {
    const { emoji } = messageReactionSchema.parse(raw);
    const existing = await this.prisma.message.findUnique({ where: { id: messageId } });
    if (!existing || existing.deletedAt) throw new NotFoundException('Xabar topilmadi');
    await this.assertMember(existing.chatId, userId);
    await this.prisma.messageReaction.upsert({
      where: { messageId_userId_emoji: { messageId, userId, emoji } },
      create: { messageId, userId, emoji },
      update: {},
    });
    return this.getMessage(messageId);
  }

  async removeReaction(userId: string, messageId: string, emojiRaw: string) {
    const { emoji } = messageReactionSchema.parse({ emoji: emojiRaw });
    const existing = await this.prisma.message.findUnique({ where: { id: messageId } });
    if (!existing) throw new NotFoundException('Xabar topilmadi');
    await this.assertMember(existing.chatId, userId);
    await this.prisma.messageReaction.deleteMany({ where: { messageId, userId, emoji } });
    return this.getMessage(messageId);
  }

  private async getMessage(messageId: string) {
    const message = await this.prisma.message.findUnique({ where: { id: messageId }, include: messageInclude });
    if (!message) throw new NotFoundException('Xabar topilmadi');
    return this.mapMessage(message);
  }

  private async assertCanPin(chatId: string, userId: string) {
    const membership = await this.assertMember(chatId, userId);
    if (membership.chat.type !== 'DIRECT' && membership.role !== 'OWNER' && membership.role !== 'ADMIN') {
      throw new ForbiddenException('Faqat adminlar xabar qadab qo‘ya oladi');
    }
    return membership;
  }

  async pinMessage(userId: string, messageId: string) {
    const message = await this.prisma.message.findUnique({ where: { id: messageId } });
    if (!message || message.deletedAt) throw new NotFoundException('Xabar topilmadi');
    await this.assertCanPin(message.chatId, userId);
    await this.prisma.messagePin.upsert({
      where: { messageId_chatId: { messageId, chatId: message.chatId } },
      create: { messageId, chatId: message.chatId, pinnedBy: userId },
      update: {},
    });
    return { chatId: message.chatId, pinned: await this.listPins(message.chatId, userId) };
  }

  async unpinMessage(userId: string, messageId: string) {
    const message = await this.prisma.message.findUnique({ where: { id: messageId } });
    if (!message) throw new NotFoundException('Xabar topilmadi');
    await this.assertCanPin(message.chatId, userId);
    await this.prisma.messagePin.deleteMany({ where: { messageId, chatId: message.chatId } });
    return { chatId: message.chatId, pinned: await this.listPins(message.chatId, userId) };
  }

  async listPins(chatId: string, userId: string): Promise<PinnedMessageDto[]> {
    await this.assertMember(chatId, userId);
    const pins = await this.prisma.messagePin.findMany({
      where: { chatId },
      include: { message: { include: { sender: { include: { profile: true } } } } },
      orderBy: { createdAt: 'desc' },
    });
    return pins
      .filter((p) => !p.message.deletedAt)
      .map((p) => ({
        id: p.id,
        messageId: p.messageId,
        content: p.message.content,
        sender: {
          id: p.message.sender.id,
          username: p.message.sender.username,
          displayName: p.message.sender.profile?.displayName ?? p.message.sender.username,
          avatarUrl: p.message.sender.profile?.avatarUrl ?? null,
        },
        createdAt: p.createdAt.toISOString(),
      }));
  }

  async forward(userId: string, raw: unknown) {
    const { messageId, toChatId } = forwardMessageSchema.parse(raw);
    const source = await this.prisma.message.findUnique({
      where: { id: messageId },
      include: { sender: { include: { profile: true } }, attachments: true },
    });
    if (!source || source.deletedAt) throw new NotFoundException('Xabar topilmadi');
    // Self-destructing media must not survive by being forwarded, and its bytes
    // may already be gone — a copy would point at a deleted file.
    if (source.attachments.some((a) => a.viewOnce || a.ttlSeconds !== null)) {
      throw new BadRequestException('O‘z-o‘zini o‘chiradigan mediani yo‘naltirib bo‘lmaydi');
    }
    await this.assertMember(source.chatId, userId);
    const target = await this.assertMember(toChatId, userId);
    if (target.chat.type === 'DIRECT') {
      const peer = await this.prisma.chatMember.findFirst({
        where: { chatId: toChatId, userId: { not: userId }, leftAt: null },
        select: { userId: true },
      });
      if (peer) await this.assertNotBlocked(userId, peer.userId);
    }
    const forwardedFrom = (source.forwardedFrom ?? source.sender.profile?.displayName ?? source.sender.username).slice(0, 128);
    const message = await this.prisma.$transaction(async (tx) => {
      const created = await tx.message.create({
        data: {
          chatId: toChatId,
          senderId: userId,
          clientMessageId: randomUUID(),
          content: source.content,
          forwardedFrom,
        },
      });
      for (const a of source.attachments) {
        await tx.messageAttachment.create({
          data: {
            messageId: created.id,
            uploaderId: userId,
            kind: a.kind,
            storageKey: a.storageKey,
            fileName: a.fileName,
            mimeType: a.mimeType,
            size: a.size,
            width: a.width,
            height: a.height,
            // A forwarded voice message stays a voice message, a round video
            // stays round, and the editor's trim/mute/cover choices travel too.
            mediaRole: a.mediaRole,
            durationMs: a.durationMs,
            waveform: a.waveform,
            spoiler: a.spoiler,
            trimStartMs: a.trimStartMs,
            trimEndMs: a.trimEndMs,
            mutedAudio: a.mutedAudio,
            coverId: a.coverId,
          },
        });
      }
      await tx.chat.update({ where: { id: toChatId }, data: { updatedAt: new Date() } });
      return tx.message.findUnique({ where: { id: created.id }, include: messageInclude });
    });
    return this.mapMessage(message!);
  }

  async markRead(userId: string, chatId: string, raw: unknown) {
    const { messageId } = markReadSchema.parse(raw);
    await this.assertMember(chatId, userId);
    const message = await this.prisma.message.findFirst({ where: { id: messageId, chatId } });
    if (!message) throw new NotFoundException('Xabar topilmadi');
    await this.prisma.$transaction([
      this.prisma.chatReadCursor.upsert({
        where: { chatId_userId: { chatId, userId } },
        update: { lastMessageId: messageId, readAt: new Date() },
        create: { chatId, userId, lastMessageId: messageId },
      }),
      this.prisma.messageReadReceipt.upsert({
        where: { messageId_userId: { messageId, userId } },
        update: { readAt: new Date() },
        create: { messageId, userId },
      }),
    ]);
    return { chatId, userId, messageId, readAt: new Date().toISOString() };
  }

  async saveDraft(userId: string, chatId: string, content: string) {
    await this.assertMember(chatId, userId);
    if (!content.trim()) {
      await this.prisma.chatDraft.deleteMany({ where: { chatId, userId } });
      return { content: '' };
    }
    const draft = await this.prisma.chatDraft.upsert({
      where: { chatId_userId: { chatId, userId } },
      create: { chatId, userId, content: content.slice(0, 4096) },
      update: { content: content.slice(0, 4096) },
    });
    return { content: draft.content, updatedAt: draft.updatedAt.toISOString() };
  }
}
