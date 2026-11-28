import { ForbiddenException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { ChatsService } from './chats.service';

const UUID = '11111111-1111-4111-8111-111111111111';
const storage = { signedUrl: vi.fn() };

describe('group role enforcement', () => {
  it('rejects a non-admin member trying to add members', async () => {
    const prisma = {
      chatMember: {
        findUnique: vi.fn().mockResolvedValue({ role: 'MEMBER', leftAt: null, chat: { type: 'GROUP', deletedAt: null } }),
      },
    };
    const service = new ChatsService(prisma as never, storage as never);
    await expect(service.addMembers('chat-id', 'actor-id', { memberIds: [UUID] })).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('prevents removing the group owner', async () => {
    const prisma = {
      chatMember: {
        findUnique: vi
          .fn()
          .mockResolvedValueOnce({ role: 'ADMIN', leftAt: null, chat: { type: 'GROUP', deletedAt: null } })
          .mockResolvedValueOnce({ role: 'OWNER', leftAt: null }),
        update: vi.fn(),
      },
    };
    const service = new ChatsService(prisma as never, storage as never);
    await expect(service.removeMember('chat-id', 'admin-id', 'owner-id')).rejects.toBeInstanceOf(ForbiddenException);
    expect(prisma.chatMember.update).not.toHaveBeenCalled();
  });

  it('lets an admin remove a regular member', async () => {
    const prisma = {
      chatMember: {
        findUnique: vi
          .fn()
          .mockResolvedValueOnce({ role: 'ADMIN', leftAt: null, chat: { type: 'GROUP', deletedAt: null } })
          .mockResolvedValueOnce({ role: 'MEMBER', leftAt: null }),
        update: vi.fn().mockResolvedValue({}),
      },
    };
    const service = new ChatsService(prisma as never, storage as never);
    await expect(service.removeMember('chat-id', 'admin-id', 'member-id')).resolves.toEqual({ removed: 'member-id' });
    expect(prisma.chatMember.update).toHaveBeenCalledOnce();
  });
});

describe('channel subscription', () => {
  function createChannelService(username: string | null, membership: { leftAt: Date | null } | null = null) {
    const prisma = {
      chat: { findUnique: vi.fn().mockResolvedValue({ type: 'CHANNEL', deletedAt: null, username }) },
      chatMember: {
        findUnique: vi.fn().mockResolvedValue(membership),
        upsert: vi.fn().mockResolvedValue({}),
      },
    };
    const storage = { signedUrl: vi.fn().mockReturnValue('https://signed.example/file') };
    return { service: new ChatsService(prisma as never, storage as never), prisma };
  }

  it('lets anyone subscribe to a public channel', async () => {
    const { service, prisma } = createChannelService('jovo_news');
    await expect(service.subscribe('bob-id', 'chat-id')).resolves.toEqual({ subscribed: true });
    expect(prisma.chatMember.upsert).toHaveBeenCalledOnce();
  });

  it('refuses a private channel to a non-member who guessed its id', async () => {
    const { service, prisma } = createChannelService(null, null);
    await expect(service.subscribe('bob-id', 'chat-id')).rejects.toBeInstanceOf(ForbiddenException);
    expect(prisma.chatMember.upsert).not.toHaveBeenCalled();
  });

  it('still lets an existing member of a private channel re-subscribe', async () => {
    const { service, prisma } = createChannelService(null, { leftAt: null });
    await expect(service.subscribe('bob-id', 'chat-id')).resolves.toEqual({ subscribed: true });
    expect(prisma.chatMember.upsert).toHaveBeenCalledOnce();
  });
});
