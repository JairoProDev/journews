import { NextRequest } from "next/server";
import { db, insertPiece, listPieces, type PieceType } from "@/lib/db";
import { createPieceSchema } from "@/lib/validators";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const typeParam = (searchParams.get("type") || "all") as PieceType | "all";
  const cursor = searchParams.get("cursor");
  const { items, nextCursor } = listPieces({
    type: typeParam,
    cursor: cursor ? Number(cursor) : undefined,
    limit: 20,
  });
  return Response.json({ items, nextCursor });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const parsed = createPieceSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const input = parsed.data;
  const piece = insertPiece({
    type: input.type,
    title: input.title,
    contentUrl: input.contentUrl,
    contentText: input.contentText,
    images: input.images,
    provider: "supabase",
    durationSeconds: undefined,
    topicTitle: input.topicTitle,
    tags: input.tags,
    location: input.location,
    creatorId: db.profiles[0]?.id || "u_demo",
    visibility: "public",
  });
  return Response.json({ ok: true, slug: piece.slug });
}


