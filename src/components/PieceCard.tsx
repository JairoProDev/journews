import type { Piece } from "@/lib/db";
import { db } from "@/lib/db";
import { CreatorBadge } from "./CreatorBadge";
import { CredibilityMeter } from "./CredibilityMeter";

export function PieceCard({ piece }: { piece: Piece }) {
  return (
    <article className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elev)] shadow-[var(--elev-1)] overflow-hidden">
      <header className="p-4 grid gap-1">
        <div className="flex items-center justify-between">
          <div className="text-[12px] leading-[16px] text-[var(--fg-muted)] capitalize">{piece.type}</div>
          <div className="flex items-center gap-2">
            <CreatorBadge verified={db.profiles.find((p) => p.id === piece.creatorId)?.role === "verified"} />
            <CredibilityMeter score={db.profiles.find((p) => p.id === piece.creatorId)?.credibilityScore || 0} />
          </div>
        </div>
        <h3 className="text-[16px] leading-[24px] font-medium">{piece.title}</h3>
      </header>
      <div className="">
        {piece.type === "video" && piece.contentUrl ? (
          <video controls playsInline className="w-full max-h-[60vh] bg-black">
            <source src={piece.contentUrl} />
          </video>
        ) : null}
        {piece.type === "audio" && piece.contentUrl ? (
          <audio controls className="w-full">
            <source src={piece.contentUrl} />
          </audio>
        ) : null}
        {piece.type === "image" && piece.images ? (
          <div className="grid gap-2 p-2">
            {piece.images.map((src, i) => (
              <img key={i} src={src} alt={piece.title} className="w-full rounded-[var(--radius-md)]" />
            ))}
          </div>
        ) : null}
        {(piece.type === "note" || piece.type === "article") && piece.contentText ? (
          <div className="p-4 text-[14px] leading-[20px] text-[var(--fg-2)]">
            {piece.contentText}
          </div>
        ) : null}
      </div>
      <footer className="p-4 border-t border-[var(--divider)]">
        <a href={`/t/${encodeURIComponent((piece.topicTitle || "tema").toLowerCase())}`}
           className="text-[14px] leading-[20px] text-[var(--primary-600)] hover:underline">
          Ver más del tema
        </a>
      </footer>
    </article>
  );
}


