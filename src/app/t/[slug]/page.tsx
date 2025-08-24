"use client";
import useSWR from "swr";
import { useParams } from "next/navigation";
import type { Piece } from "@/lib/db";
import { PieceCard } from "@/components/PieceCard";

type Response = { items: Piece[]; nextCursor: number | null };
const fetcher = (url: string) => fetch(url).then((r) => r.json());

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export default function TopicPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const { data } = useSWR<Response>(`/api/pieces?type=all`, fetcher);
  const all = data?.items ?? [];
  const filtered = all.filter((p) => p.topicTitle && slugify(p.topicTitle) === slug);
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Tema</h1>
      {filtered.length === 0 ? (
        <div className="text-[14px] leading-[20px] text-[var(--fg-muted)]">No hay piezas para este tema todavía.</div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((p) => (
            <PieceCard key={p.id} piece={p} />
          ))}
        </div>
      )}
    </div>
  );
}


