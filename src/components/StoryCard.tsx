import type { Piece } from "@/lib/db";
import { db } from "@/lib/db";
import { CreatorBadge } from "./CreatorBadge";
import { CredibilityMeter } from "./CredibilityMeter";
import { TagChip } from "./TagChip";
import { StatusPill } from "./StatusPill";
import { formatRelativeTime } from "@/utils/time";
import { MediaSkeleton } from "./Skeleton";
import { ContextHub } from "./ContextHub";
import { ReactionButton } from "./ReactionButton";
import { MetricsDisplay } from "./MetricsDisplay";
import { ImageCarousel } from "./ImageCarousel";
import { TopicDisc } from "./TopicDisc";
import { useState, useRef } from "react";
import { Layers, MessageCircle, Share2, Bookmark, MoreHorizontal } from "lucide-react";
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
  const [showComments, setShowComments] = useState(false);
  const [currentReaction, setCurrentReaction] = useState<string | null>(null);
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

  // Mock metrics
  const metrics = {
    views: 12450,
    shares: 234,
    comments: 89,
    saves: 156,
    reactions: 567
  };
  
  const typeLabels = {
    video: "TV",
    audio: "Radio",
    article: "Revista", 
    image: "Imágenes"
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
        <ImageCarousel images={piece.images} title={piece.title} />
      );
    }

    if (piece.type === "article") {
      return (
        <div className="bg-[var(--bg-base)] border border-[var(--border)] rounded-lg p-4">
          <p className="text-[14px] leading-[20px] text-[var(--fg)] line-clamp-4">
            {piece.content}
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <article 
      ref={targetRef}
      className="border border-[var(--border)] bg-[var(--bg-elev)] rounded-xl overflow-hidden hover:shadow-md transition-all group"
    >
      {/* Header con información del creador */}
      <header className="p-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
              {(creator?.handle || "C")[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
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
          <button className="p-2 rounded-full hover:bg-[var(--bg-base)] transition-colors">
            <MoreHorizontal size={16} className="text-[var(--fg-muted)]" />
          </button>
        </div>

        <h3 className="text-[16px] leading-[22px] font-bold text-[var(--fg)] mb-3 line-clamp-2">{piece.title}</h3>
      </header>

      {/* Media Content */}
      <div className="px-4 pb-3">
        {renderMedia()}
        
        {piece.type === "article" && piece.content && (
          <div className="text-[15px] leading-[22px] text-[var(--fg-2)] line-clamp-3 mt-3">
            {piece.content}
          </div>
        )}
      </div>

      {/* Footer con acciones tipo TikTok */}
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

        {/* Actions Bar */}
        <div className="flex items-center justify-between text-[var(--fg-muted)]">
          <div className="flex items-center gap-4">
            <ReactionButton 
              initialReaction={currentReaction}
              initialCount={metrics.reactions}
              onReactionChange={setCurrentReaction}
            />
            <button 
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-[var(--bg-base)] transition-all"
            >
              <MessageCircle size={16} />
              <span className="text-[13px] font-medium">{metrics.comments}</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-[var(--bg-base)] transition-all">
              <Share2 size={16} />
              <span className="text-[13px] font-medium">{metrics.shares}</span>
            </button>
          </div>

          <button className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-[var(--bg-base)] transition-all">
            <Bookmark size={16} />
            <span className="text-[13px] font-medium">{metrics.saves}</span>
          </button>
        </div>

        {/* Topic Disc */}
        {piece.topicTitle && (
          <div className="mt-3 pt-3 border-t border-[var(--border)]">
            <TopicDisc 
              topicTitle={piece.topicTitle}
              contentCount={45}
            />
          </div>
        )}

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

        {/* Metrics Display */}
        <MetricsDisplay {...metrics} />

        {/* Comments Section */}
        {showComments && (
          <div className="mt-4 pt-4 border-t border-[var(--border)]">
            <div className="text-center text-[14px] text-[var(--fg-muted)] py-4">
              Comentarios próximamente...
            </div>
          </div>
        )}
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
