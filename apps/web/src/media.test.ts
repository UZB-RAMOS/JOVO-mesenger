import { describe, expect, it } from 'vitest';
import { WAVEFORM_MAX_VALUE, WAVEFORM_PEAKS, uploadMetaSchema } from '@jovo/shared';
import { downsampleWaveform, formatDuration, replaceExtension } from './media';

describe('formatDuration', () => {
  it('formats a voice message length as mm:ss', () => {
    expect(formatDuration(0)).toBe('0:00');
    expect(formatDuration(7_400)).toBe('0:07');
    expect(formatDuration(65_000)).toBe('1:05');
    expect(formatDuration(600_000)).toBe('10:00');
  });
});

describe('downsampleWaveform', () => {
  it('always returns the stored number of 5-bit peaks', () => {
    const samples = Array.from({ length: 1000 }, (_, index) => Math.abs(Math.sin(index / 20)));
    const peaks = downsampleWaveform(samples);
    expect(peaks).toHaveLength(WAVEFORM_PEAKS);
    for (const peak of peaks) {
      expect(Number.isInteger(peak)).toBe(true);
      expect(peak).toBeGreaterThanOrEqual(0);
      expect(peak).toBeLessThanOrEqual(WAVEFORM_MAX_VALUE);
    }
  });

  it('normalises against the loudest sample, so a quiet take still shows bars', () => {
    const quiet = downsampleWaveform([0.01, 0.005, 0.01, 0.0025], 4);
    expect(Math.max(...quiet)).toBe(WAVEFORM_MAX_VALUE);
  });

  it('returns silence for an empty recording instead of throwing', () => {
    expect(downsampleWaveform([], 8)).toEqual(new Array(8).fill(0));
  });

  it('produces peaks the upload schema accepts', () => {
    const waveform = downsampleWaveform(Array.from({ length: 300 }, () => 0.5));
    const parsed = uploadMetaSchema.parse({ mediaRole: 'VOICE', durationMs: '4200', waveform: JSON.stringify(waveform) });
    expect(parsed.waveform).toEqual(waveform);
    expect(parsed.durationMs).toBe(4200);
  });
});

describe('replaceExtension', () => {
  it('keeps the name and swaps the extension', () => {
    expect(replaceExtension('rasm.png', 'jpg')).toBe('rasm.jpg');
    expect(replaceExtension('no-extension', 'jpg')).toBe('no-extension.jpg');
  });
});
