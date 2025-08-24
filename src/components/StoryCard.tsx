import type { Piece } from "@/lib/db";
import { db } from "@/lib/db";
import { CreatorBadge } from "./CreatorBadge";
import { CredibilityMeter } from "./CredibilityMeter";
import { TagChip } from "./TagChip";
import { StatusPill } from "./StatusPill";
import { formatRelativeTime } from "@/utils/time";
import { MediaSkeleton } from "./Skeleton";
import { ContextHub } from "./ContextHub";
import { useState, useRef } from "react";
import { Layers } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useMediaPreload, useMediaManager } from "@/hooks/useMediaPreload";

interface StoryCardProps {
  piece: Piece;
  layout?: "compact" | "standard" | "featured";
}

export function StoryCard({ piece, layout = "standard" }: StoryCardProps) {
  const creator = db.profiles.find((p) => p.id === piece.creatorId);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const [showContextHub, setShowContextHub] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Intersection observer for performance
  const { targetRef, isIntersecting, hasIntersected } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "100px"
  });
  
  // Media preloading and management
  useMediaPreload(piece.contentUrl, hasIntersected, piece.type === "video" ? "video" : "audio");
  useMediaManager(videoRef);
  useMediaManager(audioRef);
  
  const typeLabels = {
    video: "TV",
    audio: "Radio",
    note: "Noticias",
    article: "Noticias", 
    image: "Revista"
  };

  const TypePill = ({ type }: { type: keyof typeof typeLabels }) => (
    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--bg-base)] border border-[var(--border)] text-[11px] font-semibold text-[var(--fg-2)]">
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)]"></div>
      {typeLabels[type]}
    </div>
  );

  const ActionButton = ({ children, label, count }: { children: React.ReactNode; label: string; count?: number }) => (
    <button className="flex items-center gap-2 hover:text-[var(--primary-600)] transition-colors group" aria-label={label}>
      <div className="p-2 rounded-full group-hover:bg-[var(--primary-600)]/10 transition-colors">
        {children}
      </div>
      {count && <span className="text-[13px]">{count}</span>}
    </button>
  );

  const renderMedia = () => {
    if (!piece.contentUrl && !piece.images) return null;

    if (piece.type === "video" && piece.contentUrl) {
      return (
        <div className="relative">
          {!hasIntersected && <MediaSkeleton />}
          {hasIntersected && (
            <>
              {!mediaLoaded && <MediaSkeleton />}
              <video 
                ref={videoRef}
                controls 
                playsInline 
                className={`w-full max-h-[300px] bg-black rounded-lg ${mediaLoaded ? 'block' : 'hidden'}`}
                onLoadedData={() => setMediaLoaded(true)}
                preload="metadata"
                poster={piece.images?.[0]}
              >
                <source src={piece.contentUrl} />
                Tu navegador no soporta video.
              </video>
            </>
          )}
        </div>
      );
    }

    if (piece.type === "audio" && piece.contentUrl) {
      return (
        <div className="bg-[var(--bg-base)] rounded-lg p-4 border border-[var(--border)]">
          {hasIntersected && (
            <audio ref={audioRef} controls className="w-full" preload="metadata">
              <source src={piece.contentUrl} />
              Tu navegador no soporta audio.
            </audio>
          )}
        </div>
      );
    }

    if (piece.type === "image" && piece.images) {
      return (
        <div className="grid gap-2">
          {piece.images.map((src, i) => (
            <div key={i} className="relative">
              {!hasIntersected && <MediaSkeleton />}
              {hasIntersected && (
                <>
                  {!mediaLoaded && <MediaSkeleton />}
                  <img 
                    src={src} 
                    alt={piece.title} 
                    className={`w-full max-h-[400px] object-cover rounded-lg ${mediaLoaded ? 'block' : 'hidden'}`}
                    onLoad={() => setMediaLoaded(true)}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </>
              )}
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <article 
      ref={targetRef}
      className="border border-[var(--border)] bg-[var(--bg-elev)] rounded-xl overflow-hidden hover:shadow-md transition-all cursor-pointer group"
    >
      {/* Header */}
      <header className="p-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
              {(creator?.handle || "C")[0].toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[15px] font-bold text-[var(--fg)] truncate">{creator?.handle || "creator"}</span>
                <CreatorBadge verified={creator?.role === "verified"} />
                <span className="text-[13px] text-[var(--fg-muted)]">·</span>
                <span className="text-[13px] text-[var(--fg-muted)]">{formatRelativeTime(piece.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <TypePill type={piece.type} />
                <CredibilityMeter score={creator?.credibilityScore || 0} />
              </div>
            </div>
          </div>
        </div>

        <h3 className="text-[16px] leading-[22px] font-bold text-[var(--fg)] mb-3 line-clamp-2">{piece.title}</h3>
      </header>

      {/* Media Content */}
      <div className="px-4 pb-3">
        {renderMedia()}
        
        {(piece.type === "note" || piece.type === "article") && piece.contentText && (
          <div className="text-[15px] leading-[22px] text-[var(--fg-2)] line-clamp-3">
            {piece.contentText}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="px-4 pb-4">
        {/* Tags */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {piece.topicTitle && (
            <TagChip tag={piece.topicTitle} variant="solid" type="topic" />
          )}
          {piece.tags?.slice(0, 3).map((t, i) => (
            <TagChip key={i} tag={t} variant="ghost" type="tag" />
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between text-[var(--fg-muted)]">
          <div className="flex items-center gap-6">
            <ActionButton label="Me gusta" count={24}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </ActionButton>
            <ActionButton label="Comentarios" count={8}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </ActionButton>
            <ActionButton label="Compartir" count={12}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </ActionButton>
          </div>

          <ActionButton label="Guardar">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </ActionButton>
        </div>

        {/* Context Button */}
        <div className="mt-3 pt-3 border-t border-[var(--border)]">
          <button 
            onClick={() => setShowContextHub(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--primary-100)] text-[var(--primary-600)] hover:bg-[var(--primary-600)] hover:text-white transition-all text-[13px] font-medium group"
          >
            <Layers size={14} className="group-hover:rotate-12 transition-transform" />
            Ver contexto
          </button>
        </div>
      </footer>

      {/* Context Hub Modal */}
      <ContextHub 
        storyId={piece.topicTitle || piece.id}
        isOpen={showContextHub}
        onClose={() => setShowContextHub(false)}
      />
    </article>
  );
}
