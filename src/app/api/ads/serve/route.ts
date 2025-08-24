import { NextRequest } from "next/server";
import { pickAd } from "@/lib/ads";
import type { PieceType } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const fmt = (searchParams.get("fmt") || "all") as PieceType | "all";
  const tags = (searchParams.get("tags") || "").split(",").filter(Boolean);
  const loc = searchParams.get("loc") || undefined;
  const ad = pickAd(fmt, tags, loc);
  return Response.json({ ad });
}


