import { describe, expect, it } from 'vitest';
import { editMessageSchema, messageContentSchema, messageReactionSchema, registerSchema, usernameSchema, uzPhoneSchema, phoneRegisterSchema, uploadMetaSchema, MAX_MEDIA_MS } from './index';

describe('shared validation', () => {
  it('normalizes email and username', () => {
    const value = registerSchema.parse({
      email: 'ALICE@EXAMPLE.COM',
      username: 'Alice_01',
      displayName: 'Alice',
      password: 'JOVO1234',
    });
    expect(value.email).toBe('alice@example.com');
    expect(value.username).toBe('alice_01');
  });

  it('rejects unsafe usernames and blank messages', () => {
    expect(usernameSchema.safeParse('a/b').success).toBe(false);
    expect(messageContentSchema.safeParse('   ').success).toBe(false);
  });

  it('validates message edits and emoji reactions', () => {
    expect(editMessageSchema.parse({ content: '  Yangilangan xabar  ' }).content).toBe('Yangilangan xabar');
    expect(messageReactionSchema.parse({ emoji: ' 👍 ' }).emoji).toBe('👍');
    expect(messageReactionSchema.safeParse({ emoji: '' }).success).toBe(false);
  });

  it('accepts valid +998 phone numbers and strips separators', () => {
    expect(uzPhoneSchema.parse('+998 90 123 45 67')).toBe('+998901234567');
    expect(uzPhoneSchema.parse('+998(90)123-45-67')).toBe('+998901234567');
    expect(phoneRegisterSchema.parse({ phone: '+998901234567', username: 'Aziz_01', displayName: 'Aziz' }).username).toBe('aziz_01');
  });

  it('rejects non-+998 and malformed phone numbers', () => {
    expect(uzPhoneSchema.safeParse('+79001234567').success).toBe(false); // wrong country code
    expect(uzPhoneSchema.safeParse('+99890123456').success).toBe(false); // 8 digits
    expect(uzPhoneSchema.safeParse('998901234567').success).toBe(false); // missing +
    expect(uzPhoneSchema.safeParse('+9989012345678').success).toBe(false); // 10 digits
  });
});

describe('upload metadata (M37 media)', () => {
  it('accepts a trim window past the voice-recording cap', () => {
    // Regression: durationMs and the trim window used to share MAX_VOICE_MS
    // (10 minutes), so trimming a 15-minute video was rejected outright.
    const fifteenMinutes = 15 * 60 * 1000;
    const parsed = uploadMetaSchema.parse({
      durationMs: String(fifteenMinutes),
      trimStartMs: String(12 * 60 * 1000),
      trimEndMs: String(14 * 60 * 1000),
    });
    expect(parsed.durationMs).toBe(fifteenMinutes);
    expect(parsed.trimStartMs).toBe(720_000);
    expect(parsed.trimEndMs).toBe(840_000);
  });

  it('still rejects absurd durations and a backwards trim window', () => {
    expect(uploadMetaSchema.safeParse({ durationMs: String(MAX_MEDIA_MS + 1) }).success).toBe(false);
    expect(uploadMetaSchema.safeParse({ trimStartMs: '5000', trimEndMs: '4000' }).success).toBe(false);
  });

  it('coerces multipart text fields to their real types', () => {
    const parsed = uploadMetaSchema.parse({
      mediaRole: 'VOICE',
      spoiler: 'true',
      viewOnce: 'false',
      ttlSeconds: '10',
      waveform: '[0,31,15]',
    });
    expect(parsed.spoiler).toBe(true);
    expect(parsed.viewOnce).toBe(false);
    expect(parsed.ttlSeconds).toBe(10);
    expect(parsed.waveform).toEqual([0, 31, 15]);
  });

  it('treats ttlSeconds 0 as "clear the timer" and rejects other values', () => {
    expect(uploadMetaSchema.parse({ ttlSeconds: '0' }).ttlSeconds).toBe(0);
    expect(uploadMetaSchema.safeParse({ ttlSeconds: '7' }).success).toBe(false);
  });
});
