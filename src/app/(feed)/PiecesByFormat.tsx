"use client";
import useSWR from "swr";
import { PieceCard } from "@/components/PieceCard";
import { AdCardSponsored } from "@/components/AdCardSponsored";
import type { Piece } from "@/lib/db";

type Response = { items: Piece[]; nextCursor: number | null };

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function PiecesByFormat({ type }: { type: string }) {
  const { data } = useSWR<Response>(`/api/pieces?type=${type}`, fetcher);
  const items = data?.items ?? [];
  return (
    <div className="grid gap-4 pb-20 md:pb-0">
      {items.map((p, idx) => {
        const showAd = idx !== 0 && idx % 8 === 0;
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


