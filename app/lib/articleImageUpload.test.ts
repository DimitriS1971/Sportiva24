import { describe, expect, it } from 'vitest';
import { MAX_ARTICLE_IMAGE_SIZE, validateArticleImage } from './articleImageUpload';

describe('validateArticleImage', () => {
  it.each([
    ['image/jpeg', 'jpg', [0xff, 0xd8, 0xff]],
    ['image/png', 'png', [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]],
    ['image/webp', 'webp', [0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50]],
  ] as const)('accepts %s images with a matching file signature', (type, extension, header) => {
    expect(validateArticleImage({ type, size: 1024, header: new Uint8Array(header) })).toEqual({
      ok: true,
      extension,
    });
  });

  it('rejects unsupported, empty, oversized, and mismatched files', () => {
    const header = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

    expect(validateArticleImage({ type: 'image/svg+xml', size: 1024, header }).ok).toBe(false);
    expect(validateArticleImage({ type: 'image/png', size: 0, header }).ok).toBe(false);
    expect(validateArticleImage({ type: 'image/png', size: MAX_ARTICLE_IMAGE_SIZE + 1, header }).ok).toBe(false);
    expect(validateArticleImage({ type: 'image/jpeg', size: 1024, header }).ok).toBe(false);
  });
});
