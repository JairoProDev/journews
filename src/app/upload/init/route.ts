import { NextRequest } from "next/server";
import { getSupabaseServer, getPublicFileUrl } from "@/lib/supabase";

type Body = {
  bucket?: string;
  path?: string; // optional client-suggested
  ext?: string; // e.g. mp4, mp3, jpg
};

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as Body;
  const bucket = body.bucket || process.env.NEXT_PUBLIC_SUPABASE_BUCKET || "media";
  const ext = body.ext?.replace(/\./g, "");
  const supabase = getSupabaseServer();
  if (!supabase) {
    return Response.json({ ok: false, error: "Supabase not configured" }, { status: 400 });
  }
  const key = body.path || `uploads/${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext ? `.${ext}` : ""}`;
  const { data, error } = await supabase.storage.from(bucket).createSignedUploadUrl(key);
  if (error || !data) {
    return Response.json({ ok: false, error: error?.message || "failed" }, { status: 500 });
  }
  const publicUrl = getPublicFileUrl(bucket, key);
  return Response.json({ ok: true, bucket, path: key, token: data.token, signedUrl: data.signedUrl, publicUrl });
}


