import type { Piece } from "@/lib/db";
import { db } from "@/lib/db";
import { CreatorBadge } from "./CreatorBadge";
import { CredibilityMeter } from "./CredibilityMeter";

export function PieceCard({ piece }: { piece: Piece }) {
  const creator = db.profiles.find((p) => p.id === piece.creatorId);
  const typeLabels = {
    video: "📺 TV",
    audio: "📻 Radio", 
    note: "📰 Periódico",
    article: "📰 Periódico",
    image: "📸 Revista"
  };
  
  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)] shadow-[var(--elev-2)] overflow-hidden hover:shadow-[var(--elev-3)] transition-all duration-300">
      <header className="p-6 grid gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white font-semibold text-lg">
              {(creator?.handle || "C")[0].toUpperCase()}
            </div>
            <div className="grid leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-semibold">{creator?.handle || "creator"}</span>
                <CreatorBadge verified={creator?.role === "verified"} />
              </div>
              <span className="text-[13px] text-[var(--fg-muted)] font-medium">{typeLabels[piece.type] || piece.type}</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <CredibilityMeter score={creator?.credibilityScore || 0} />
            <span className="text-[11px] text-[var(--fg-muted)] font-medium">hace 2h</span>
          </div>
        </div>
        <h3 className="text-[20px] leading-[28px] font-bold font-serif text-[var(--fg)]">{piece.title}</h3>
      </header>
      <div className="">
        {piece.type === "video" && piece.contentUrl ? (
          <video controls playsInline className="w-full max-h-[480px] bg-black rounded-none">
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
              <img key={i} src={src} alt={piece.title} className="w-full max-h-[480px] object-cover rounded-[var(--radius-md)]" />
            ))}
          </div>
        ) : null}
        {(piece.type === "note" || piece.type === "article") && piece.contentText ? (
          <div className="p-4 text-[14px] leading-[20px] text-[var(--fg-2)]">
            {piece.contentText}
          </div>
        ) : null}
      </div>
      <footer className="p-6 pt-4 border-t border-[var(--divider)] space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          {piece.topicTitle ? (
            <a href={`/t/${encodeURIComponent((piece.topicTitle || "tema").toLowerCase())}`} className="px-3 py-1.5 rounded-full bg-[var(--primary-100)] text-[13px] leading-[16px] text-[var(--primary-600)] font-medium hover:bg-[var(--primary-600)] hover:text-white transition-colors">
              {piece.topicTitle}
            </a>
          ) : null}
          {piece.tags?.slice(0, 2).map((t, i) => (
            <span key={i} className="px-3 py-1.5 rounded-full bg-[var(--bg-base)] text-[13px] leading-[16px] text-[var(--fg-2)] font-medium border border-[var(--border)]">#{t}</span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <a href={`/t/${encodeURIComponent((piece.topicTitle || "tema").toLowerCase())}`} className="text-[14px] leading-[20px] text-[var(--primary-600)] hover:text-[var(--primary-500)] font-medium transition-colors">
            Explorar tema →
          </a>
          <div className="flex items-center gap-3 text-[var(--fg-muted)]">
            <button className="hover:text-[var(--primary-600)] transition-colors">♡</button>
            <button className="hover:text-[var(--primary-600)] transition-colors">💬</button>
            <button className="hover:text-[var(--primary-600)] transition-colors">↗</button>
          </div>
        </div>
      </footer>
    </article>
  );
}


