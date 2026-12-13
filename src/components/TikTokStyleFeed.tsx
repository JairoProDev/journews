"use client";

import { useState, useEffect, useRef } from "react";
import type { Piece } from "@/lib/types";
import { db } from "@/lib/db";
import { Volume2, VolumeX } from "lucide-react";
import { CardSkeleton } from "./Skeleton";
import { TikTokActions } from "./TikTokActions";

interface TikTokStyleFeedProps {
  type?: "all" | "video" | "audio" | "note" | "article" | "image" | "mixed_text";
}

export function TikTokStyleFeed({ type = "all" }: TikTokStyleFeedProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [loading, setLoading] = useState(true);
  const [muted, setMuted] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Cargar datos de la nueva estructura
    const items = db.getPieces(type);
    setPieces(items);
    setLoading(false);
  }, [type]);

  const handleScroll = (direction: "up" | "down") => {
    if (direction === "up" && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else if (direction === "down" && currentIndex < pieces.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY > 0) {
      handleScroll("down");
    } else {
      handleScroll("up");
    }
  };

  // Teclado (flechas arriba/abajo, PgUp/PgDn, Space)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        handleScroll("down");
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        handleScroll("up");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentIndex, pieces.length]);

  // Touch (swipe vertical)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let startY = 0;
    const onTouchStart = (e: TouchEvent) => { startY = e.touches[0].clientY; };
    const onTouchEnd = (e: TouchEvent) => {
      const endY = e.changedTouches[0].clientY;
      const delta = endY - startY;
      if (Math.abs(delta) < 30) return;
      if (delta < 0) handleScroll("down"); else handleScroll("up");
    };
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [currentIndex, pieces.length]);

  // Autoplay/pause videos según la pieza activa
  useEffect(() => {
    const videos = containerRef.current?.querySelectorAll("video") || [];
    videos.forEach((v, idx) => {
      try {
        if (idx === 0) return; // not reliable ordering
      } catch {}
    });
  }, []);

  if (loading) {
    return (
      <div className="h-[calc(100vh-180px)] md:h-[calc(100vh-180px)] overflow-hidden rounded-2xl">
        <CardSkeleton />
      </div>
    );
  }

  if (pieces.length === 0) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-[var(--fg-muted)]">
        No hay contenido disponible
      </div>
    );
  }

  const currentPiece = pieces[currentIndex];

  return (
    <div 
      ref={containerRef} 
      className="relative h-[calc(100vh-140px)] md:h-[calc(100vh-140px)] overscroll-contain overflow-hidden rounded-2xl"
      role="region"
      aria-label="Feed de noticias"
      aria-live="polite"
      tabIndex={0}
    >
      {/* Contador de Posts */}
      <div className="absolute top-4 right-4 z-10 bg-[var(--bg-elev)]/90 backdrop-blur px-3 py-2 rounded-full text-[14px] font-medium text-[var(--fg-2)]" aria-label={`Artículo ${currentIndex + 1} de ${pieces.length}`}>
        {currentIndex + 1} de {pieces.length}
      </div>

      {/* Controles de audio del video (sin superponer el contenido principal) */}
      {currentPiece?.type === "video" ? (
        <button
          onClick={() => setMuted((m) => !m)}
          className="absolute right-4 top-16 z-10 p-2 rounded-full bg-[var(--bg-elev)]/80 backdrop-blur border border-[var(--border)] text-[var(--fg-2)] hover:text-[var(--fg)] focus-visible:ring-2 focus-visible:ring-[var(--accent-green)]"
          aria-label={muted ? "Activar sonido" : "Silenciar"}
          aria-pressed={!muted}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      ) : null}

      {/* Pieza actual a pantalla completa */}
      <FullScreenPiece piece={currentPiece} muted={muted} onWheel={handleWheel} />

      {/* Progress Bar */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-64">
        <div className="bg-black/30 rounded-full h-1 overflow-hidden backdrop-blur" role="progressbar" aria-valuenow={currentIndex + 1} aria-valuemin={1} aria-valuemax={pieces.length}>
          <div 
            className="h-full bg-[var(--accent-green)] transition-all duration-300 ease-out rounded-full"
            style={{ width: `${((currentIndex + 1) / pieces.length) * 100}%` }}
          />
        </div>
        <div className="text-center mt-2 text-white/80 text-[11px] font-medium">
          {currentIndex + 1} de {pieces.length}
        </div>
      </div>
    </div>
  );
}

function FullScreenPiece({ piece, muted, onWheel }: { piece: Piece; muted: boolean; onWheel: (e: React.WheelEvent) => void }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="h-full w-full" onWheel={onWheel}>
      {/* Media background */}
      {piece.type === "video" && piece.contentUrl ? (
        <div className="relative h-full w-full" onClick={togglePlayPause}>
          <video
            ref={videoRef}
            src={piece.contentUrl}
            autoPlay
            muted={muted}
            loop
            playsInline
            className="h-full w-full object-cover cursor-pointer"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            aria-label={`Video: ${piece.title}`}
          />
          {/* Play/Pause indicator */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="p-4 rounded-full bg-white/90 text-[var(--fg)]">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
          )}
          
          {/* Botones de interacción para videos */}
          <TikTokActions
            pieceId={piece.id}
            initialLikes={Math.floor(Math.random() * 1000)}
            initialComments={Math.floor(Math.random() * 100)}
            initialShares={Math.floor(Math.random() * 50)}
            initialSaves={Math.floor(Math.random() * 200)}
            isMuted={muted}
            onToggleMute={() => {}}
          />
        </div>
      ) : piece.type === "image" && piece.images ? (
        <div className="relative h-full w-full">
          <img src={piece.images[0]} alt={piece.title} className="h-full w-full object-cover" loading="lazy" />
          
          {/* Botones de interacción para imágenes */}
          <TikTokActions
            pieceId={piece.id}
            initialLikes={Math.floor(Math.random() * 1000)}
            initialComments={Math.floor(Math.random() * 100)}
            initialShares={Math.floor(Math.random() * 50)}
            initialSaves={Math.floor(Math.random() * 200)}
            isMuted={muted}
            onToggleMute={() => {}}
          />
        </div>
      ) : (
        <div className="h-full w-full bg-[var(--bg-elev)] overflow-y-auto relative">
          <div className="max-w-3xl mx-auto p-8">
            <h1 className="text-[28px] font-bold text-[var(--fg)] mb-6 leading-tight tracking-tight text-center">{piece.title}</h1>
            {piece.content ? (
              <div className="text-[16px] leading-[28px] text-[var(--fg-2)] whitespace-pre-wrap mb-8 text-justify max-w-2xl mx-auto">
                {piece.content}
              </div>
            ) : null}
            {piece.type === "audio" && piece.contentUrl ? (
              <div className="mt-6 bg-[var(--bg-base)] rounded-xl border border-[var(--border)] p-4">
                <audio controls className="w-full" preload="metadata">
                  <source src={piece.contentUrl} />
                  Tu navegador no soporta el elemento de audio.
                </audio>
              </div>
            ) : null}
            
            {/* Tags para artículos y audio */}
            <div className="flex flex-wrap gap-2 mt-8 justify-center">
              {piece.topicTitle ? (
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--accent-green)]/10 text-[12px] text-[var(--accent-green)] font-semibold border border-[var(--accent-green)]/20">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-green)]"></span>
                  {piece.topicTitle}
                </span>
              ) : null}
              {piece.tags?.slice(0, 4).map((t, i) => (
                <span key={i} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--bg-base)] text-[12px] text-[var(--fg-muted)] font-medium border border-[var(--border)]">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-green)]"></span>
                  {t}
                </span>
              ))}
            </div>
          </div>
          
          {/* Botones de interacción para artículos y audio */}
          <TikTokActions
            pieceId={piece.id}
            initialLikes={Math.floor(Math.random() * 1000)}
            initialComments={Math.floor(Math.random() * 100)}
            initialShares={Math.floor(Math.random() * 50)}
            initialSaves={Math.floor(Math.random() * 200)}
            isMuted={muted}
            onToggleMute={() => {}}
          />
        </div>
      )}

      {/* Overlay solo para video/imagen con metadatos */}
      {(piece.type === "video" || piece.type === "image") && (
        <div className="pointer-events-none absolute inset-0 flex flex-col">
          <div className="p-4 md:p-6 bg-gradient-to-b from-black/70 via-black/20 to-transparent text-white">
            <div className="max-w-2xl">
              <div className="text-[13px] opacity-90 font-semibold tracking-wide uppercase">{piece.type}</div>
              <h2 className="text-[20px] md:text-[24px] font-bold leading-tight drop-shadow-lg line-clamp-2">{piece.title}</h2>
            </div>
          </div>
          <div className="mt-auto p-4 md:p-6 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
            <div className="max-w-2xl flex flex-wrap gap-2 mb-4">
              {piece.topicTitle ? (
                <a href={`/t/${encodeURIComponent((piece.topicTitle || "tema").toLowerCase())}`} className="pointer-events-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 text-[12px] text-[var(--primary-600)] font-semibold shadow-lg">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--primary-600)]"></span>
                  {piece.topicTitle}
                </a>
              ) : null}
              {piece.tags?.slice(0, 4).map((t, i) => (
                <a key={i} href={`/tag/${encodeURIComponent(t.toLowerCase())}`} className="pointer-events-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/90 text-[12px] text-[var(--fg)] font-medium shadow-lg">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-green)]"></span>
                  {t}
                </a>
              ))}
            </div>
            {/* Línea verde separada de los tags */}
            <div className="max-w-2xl">
              <div className="h-1 bg-[var(--accent-green)] rounded-full"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
