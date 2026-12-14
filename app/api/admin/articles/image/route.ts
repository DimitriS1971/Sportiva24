import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { validateArticleImage } from '@/app/lib/articleImageUpload';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const bucketName = 'Sportiva24';
const signedUrlLifetimeSeconds = 10 * 365 * 24 * 60 * 60;

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'No se pudo leer el archivo adjunto.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Adjunta una imagen para continuar.' }, { status: 400 });
  }

  const validation = validateArticleImage({
    type: file.type,
    size: file.size,
    header: new Uint8Array(await file.slice(0, 12).arrayBuffer()),
  });
  if (!validation.ok) return NextResponse.json({ error: validation.error }, { status: 400 });

  const storage = supabase.storage.from(bucketName);
  const path = `articles/${randomUUID()}.${validation.extension}`;
  const { error: uploadError } = await storage.upload(path, file, {
    cacheControl: '31536000',
    contentType: file.type,
    upsert: false,
  });
  if (uploadError) return NextResponse.json({ error: uploadError.message }, { status: 500 });

  const { data, error: signingError } = await storage.createSignedUrl(path, signedUrlLifetimeSeconds);
  if (signingError) {
    const { error: cleanupError } = await storage.remove([path]);
    const detail = cleanupError
      ? `${signingError.message} No se pudo limpiar el archivo subido: ${cleanupError.message}`
      : signingError.message;
    return NextResponse.json({ error: detail }, { status: 500 });
  }

  return NextResponse.json({ image: data.signedUrl });
}
