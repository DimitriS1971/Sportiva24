export const MAX_ARTICLE_IMAGE_SIZE = 4 * 1024 * 1024;

const imageExtensions = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
} as const;

type ArticleImageMimeType = keyof typeof imageExtensions;

type ArticleImageValidationInput = {
  type: string;
  size: number;
  header: Uint8Array;
};

type ArticleImageValidation =
  | { ok: true; extension: string }
  | { ok: false; error: string };

function matchesImageSignature(type: ArticleImageMimeType, header: Uint8Array) {
  if (type === 'image/png') {
    return [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((byte, index) => header[index] === byte);
  }

  if (type === 'image/jpeg') {
    return header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  }

  return (
    String.fromCharCode(...header.slice(0, 4)) === 'RIFF' &&
    String.fromCharCode(...header.slice(8, 12)) === 'WEBP'
  );
}

export function validateArticleImage({
  type,
  size,
  header,
}: ArticleImageValidationInput): ArticleImageValidation {
  if (size <= 0) return { ok: false, error: 'El archivo está vacío.' };
  if (size > MAX_ARTICLE_IMAGE_SIZE) return { ok: false, error: 'La imagen no puede superar los 4 MB.' };
  if (type !== 'image/jpeg' && type !== 'image/png' && type !== 'image/webp') {
    return { ok: false, error: 'Adjunta una imagen PNG, JPG o WebP.' };
  }

  if (!matchesImageSignature(type, header)) {
    return { ok: false, error: 'El contenido del archivo no coincide con su formato de imagen.' };
  }

  return { ok: true, extension: imageExtensions[type] };
}
