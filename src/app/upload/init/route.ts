import { NextRequest } from "next/server";

export async function POST(_req: NextRequest) {
  // Plan A placeholder: in real impl, return Supabase Storage signed URL
  return Response.json({ ok: true, uploadUrl: "https://example.com/upload" });
}


