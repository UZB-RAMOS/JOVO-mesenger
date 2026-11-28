import { describe, expect, it, vi } from 'vitest';
import { ChatGateway } from './chat.gateway';

/**
 * A dropped socket must release the call, otherwise both participants stay in
 * `callByUser` and every later call is refused with "Band".
 */
function createGateway(otherSockets: Array<{ id: string; userId: string }> = []) {
  const emitted: Array<{ userId: string; event: string }> = [];
  const sockets = otherSockets.map((socket) => ({ id: socket.id, data: { auth: { userId: socket.userId } }, emit: vi.fn() }));
  const gateway = new ChatGateway({} as never, {} as never, {} as never);
  gateway.server = {
    fetchSockets: vi.fn().mockResolvedValue(sockets),
    to: vi.fn().mockReturnValue({ emit: vi.fn() }),
  } as never;
  // emitUser is private; record who would have been told instead of faking io.
  (gateway as unknown as { emitUser: (userId: string, event: string) => Promise<void> }).emitUser = async (userId, event) => {
    emitted.push({ userId, event });
  };
  const call = {
    id: 'call-1',
    chatId: 'chat-1',
    callerId: 'alice-id',
    calleeId: 'bob-id',
    mode: 'audio' as const,
    timeout: setTimeout(() => undefined, 60_000),
  };
  const calls = (gateway as unknown as { calls: Map<string, typeof call> }).calls;
  const callByUser = (gateway as unknown as { callByUser: Map<string, string> }).callByUser;
  calls.set(call.id, call);
  callByUser.set(call.callerId, call.id);
  callByUser.set(call.calleeId, call.id);
  return { gateway, calls, callByUser, emitted };
}

describe('call cleanup on disconnect', () => {
  it('ends the call and frees both users', async () => {
    const { gateway, calls, callByUser, emitted } = createGateway();
    await gateway.handleDisconnect({ id: 'socket-1', data: { auth: { userId: 'bob-id' } } } as never);
    expect(calls.size).toBe(0);
    expect(callByUser.size).toBe(0);
    expect(emitted.map((item) => item.userId).sort()).toEqual(['alice-id', 'bob-id']);
  });

  it('keeps the call when the same user still has another device connected', async () => {
    const { gateway, calls, callByUser } = createGateway([{ id: 'socket-2', userId: 'bob-id' }]);
    await gateway.handleDisconnect({ id: 'socket-1', data: { auth: { userId: 'bob-id' } } } as never);
    expect(calls.size).toBe(1);
    expect(callByUser.size).toBe(2);
  });

  it('ignores a socket that was never authenticated', async () => {
    const { gateway, calls } = createGateway();
    await gateway.handleDisconnect({ id: 'socket-9', data: {} } as never);
    expect(calls.size).toBe(1);
  });
});
