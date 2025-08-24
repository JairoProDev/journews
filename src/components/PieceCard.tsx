import type { Piece } from "@/lib/db";
import { db } from "@/lib/db";
import { CreatorBadge } from "./CreatorBadge";
import { CredibilityMeter } from "./CredibilityMeter";

export function PieceCard({ piece }: { piece: Piece }) {
  const creator = db.profiles.find((p) => p.id === piece.creatorId);
  const typeLabels = {
    video: "TV",
    audio: "Radio", 
    note: "Noticias",
    article: "Noticias",
    image: "Revista"
  };
  
  return (
    <article className="border border-[var(--border)] bg-[var(--bg-elev)] rounded-xl overflow-hidden hover:bg-[var(--bg-base)] transition-colors cursor-pointer">
      <header className="p-4 pb-3">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
            {(creator?.handle || "C")[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[15px] font-bold text-[var(--fg)] truncate">{creator?.handle || "creator"}</span>
              <CreatorBadge verified={creator?.role === "verified"} />
              <span className="text-[13px] text-[var(--fg-muted)]">·</span>
              <span className="text-[13px] text-[var(--fg-muted)]">2h</span>
            </div>
            <div className="flex items-center gap-2 text-[13px] text-[var(--fg-muted)]">
              <span>{typeLabels[piece.type]}</span>
              <CredibilityMeter score={creator?.credibilityScore || 0} />
            </div>
          </div>
        </div>
      </header>
      
      <div className="px-4 pb-3">
        <h3 className="text-[16px] leading-[22px] font-bold text-[var(--fg)] mb-3">{piece.title}</h3>
        
        {piece.type === "video" && piece.contentUrl ? (
          <video controls playsInline className="w-full max-h-[300px] bg-black rounded-lg">
            <source src={piece.contentUrl} />
          </video>
        ) : null}
        
        {piece.type === "audio" && piece.contentUrl ? (
          <div className="bg-[var(--bg-base)] rounded-lg p-4 border border-[var(--border)]">
            <audio controls className="w-full">
              <source src={piece.contentUrl} />
            </audio>
          </div>
        ) : null}
        
        {piece.type === "image" && piece.images ? (
          <div className="grid gap-2">
            {piece.images.map((src, i) => (
              <img key={i} src={src} alt={piece.title} className="w-full max-h-[400px] object-cover rounded-lg" />
            ))}
          </div>
        ) : null}
        
        {(piece.type === "note" || piece.type === "article") && piece.contentText ? (
          <div className="text-[15px] leading-[22px] text-[var(--fg)] mb-3">
            {piece.contentText}
          </div>
        ) : null}
      </div>
      
      <footer className="px-4 pb-4">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {piece.topicTitle ? (
            <a href={`/t/${encodeURIComponent((piece.topicTitle || "tema").toLowerCase())}`} className="px-2 py-1 rounded bg-[var(--primary-100)] text-[12px] text-[var(--primary-600)] font-medium hover:bg-[var(--primary-600)] hover:text-white transition-colors">
              {piece.topicTitle}
            </a>
          ) : null}
          {piece.tags?.slice(0, 3).map((t, i) => (
            <a
              key={i}
              href={`/tag/${encodeURIComponent(t.toLowerCase())}`}
              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[var(--bg-base)] text-[12px] text-[var(--fg-2)] border border-[var(--border)] hover:bg-[var(--bg-elev)] hover:text-[var(--fg)] transition-colors"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)]"></span>
              <span className="font-medium">{t}</span>
            </a>
          ))}
        </div>
        
        <div className="flex items-center justify-between text-[var(--fg-muted)]">
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 hover:text-[var(--danger)] transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-[var(--danger)]/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-[13px]">24</span>
            </button>
            <button className="flex items-center gap-2 hover:text-[var(--primary-600)] transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-[var(--primary-600)]/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <span className="text-[13px]">8</span>
            </button>
            <button className="flex items-center gap-2 hover:text-[var(--primary-600)] transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-[var(--primary-600)]/10 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
              </div>
              <span className="text-[13px]">12</span>
            </button>
          </div>
          
          <button className="flex items-center gap-2 hover:text-[var(--primary-600)] transition-colors group">
            <div className="p-2 rounded-full group-hover:bg-[var(--primary-600)]/10 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
          </button>
        </div>
      </footer>
    </article>
  );
}


