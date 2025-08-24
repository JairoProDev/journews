"use client";
import useSWR from "swr";
import { PieceCard } from "@/components/PieceCard";
import { AdCardSponsored } from "@/components/AdCardSponsored";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import type { Piece } from "@/lib/db";

type Response = { items: Piece[]; nextCursor: number | null };

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function PiecesByFormat({ type }: { type: "all" | "video" | "audio" | "note" | "article" | "image" | "mixed_text" }) {
  const { data } = useSWR<Response>(`/api/pieces?type=${type}`, fetcher);
  const items = data?.items ?? [];
  return (
    <div className="grid gap-4 pb-20 md:pb-0">
      {items.map((p, idx) => {
        const showAd = shouldShowAd("feed_card", idx);
        return (
          <div key={p.id} className="grid gap-4">
            {showAd ? (
              <AdCardSponsored
                ad={{
                  id: "placeholder",
                  name: "Demo",
                  type: "card",
                  assetUrl:
                    "https://images.unsplash.com/photo-1523246191915-4fd9c3f1e549?w=1200",
                  title: "Patrocinado de demo",
                  ctaLabel: "Conocer",
                  ctaUrl: "https://example.com",
                  targetFormats: [],
                  targetTags: [],
                  targetLocations: [],
                  dailyCap: 3,
                  isActive: true,
                  createdAt: Date.now(),
                }}
              />
            ) : null}
            <PieceCard piece={p} />
          </div>
        );
      })}
    </div>
  );
}

function shouldShowAd(slot: string, index: number) {
  if (index === 0) return false;
  const key = `jn_cap_${slot}`;
  const day = new Date().toISOString().slice(0, 10);
  const raw = typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
  let state: { day: string; count: number } = raw ? JSON.parse(raw) : { day, count: 0 };
  if (state.day !== day) state = { day, count: 0 };
  const interval = 8;
  const willShow = index % interval === 0 && state.count < 3;
  if (willShow && typeof window !== "undefined") {
    state.count += 1;
    window.localStorage.setItem(key, JSON.stringify(state));
    try { track("ad_impression", { slot, index }); } catch {}
  }
  return willShow;
}


