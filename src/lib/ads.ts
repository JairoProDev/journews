import type { AdCampaign, PieceType } from "./db";
import { db } from "./db";

export function pickAd(
  fmt: PieceType | "all",
  userTags: string[] = [],
  userLoc?: string
): AdCampaign | null {
  const candidates = db.adCampaigns
    .filter((c) => c.isActive)
    .filter((c) => c.type === "card")
    .filter((c) => fmt === "all" || c.targetFormats.length === 0 || c.targetFormats.includes(fmt))
    .filter(
      (c) =>
        c.targetLocations.length === 0 ||
        (userLoc ? c.targetLocations.some((loc) => userLoc.includes(loc)) : false)
    )
    .filter(
      (c) => c.targetTags.length === 0 || c.targetTags.some((t) => userTags.includes(t))
    );
  if (candidates.length === 0) return null;
  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}


