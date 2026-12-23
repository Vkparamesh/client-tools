import { describe, expect, it } from 'vitest';
import {
  buildOutputFilename,
  computeSavingsPercent,
  formatBytes,
  validateImageFile,
} from './index';

describe('validateImageFile', () => {
  it('accepts valid JPEG within size limit', () => {
    const res = validateImageFile({ name: 'photo.jpg', type: 'image/jpeg', size: 1024 });
    expect(res.valid).toBe(true);
  });

  it('rejects unsupported MIME type', () => {
    const res = validateImageFile({ name: 'doc.pdf', type: 'application/pdf', size: 1024 });
    expect(res.valid).toBe(false);
    expect(res.error).toContain('Unsupported format');
  });

  it('rejects oversized files', () => {
    const res = validateImageFile(
      { name: 'huge.png', type: 'image/png', size: 30 * 1024 * 1024 },
      ['image/png']
    );
    expect(res.valid).toBe(false);
    expect(res.error).toContain('exceeds');
  });
});

describe('formatBytes & computeSavingsPercent & buildOutputFilename', () => {
  it('formats bytes cleanly', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(2 * 1024 * 1024)).toBe('2.0 MB');
  });

  it('computes savings percent', () => {
    expect(computeSavingsPercent(1000, 400)).toBe(60);
    expect(computeSavingsPercent(0, 100)).toBe(0);
  });

  it('builds output filenames', () => {
    expect(buildOutputFilename('vacation.photo.png', 'compressed', 'jpg')).toBe(
      'vacation.photo-compressed.jpg'
    );
  });
});
