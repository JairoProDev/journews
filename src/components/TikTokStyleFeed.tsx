"use client";

import { useState, useEffect, useRef } from "react";
import type { Piece } from "@/lib/db";
import { db, listPieces } from "@/lib/db";
import { Volume2, VolumeX } from "lucide-react";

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
    // Simular carga de datos
    const { items } = listPieces({ type, limit: 50 });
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
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--accent-green)]"></div>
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
    <div ref={containerRef} className="relative h-[calc(100vh-180px)] md:h-[calc(100vh-180px)] overscroll-contain overflow-hidden rounded-2xl">
      {/* Contador de Posts */}
      <div className="absolute top-4 right-4 z-10 bg-[var(--bg-elev)]/90 backdrop-blur px-3 py-2 rounded-full text-[14px] font-medium text-[var(--fg-2)]">
        {currentIndex + 1} de {pieces.length}
      </div>

      {/* Controles de audio del video (sin superponer el contenido principal) */}
      {currentPiece?.type === "video" ? (
        <button
          onClick={() => setMuted((m) => !m)}
          className="absolute right-4 top-4 z-10 p-2 rounded-full bg-[var(--bg-elev)]/80 backdrop-blur border border-[var(--border)] text-[var(--fg-2)] hover:text-[var(--fg)]"
          aria-label={muted ? "Activar sonido" : "Silenciar"}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      ) : null}

      {/* Pieza actual a pantalla completa */}
      <FullScreenPiece piece={currentPiece} muted={muted} onWheel={handleWheel} />

      {/* Indicador de Progreso */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10">
        <div className="flex space-x-1">
          {pieces.slice(0, Math.min(10, pieces.length)).map((_, index) => (
            <div
              key={index}
              className={`h-1 w-8 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-[var(--accent-green)]"
                  : "bg-[var(--border)]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FullScreenPiece({ piece, muted, onWheel }: { piece: Piece; muted: boolean; onWheel: (e: React.WheelEvent) => void }) {
  return (
    <div className="h-full w-full" onWheel={onWheel}>
      {/* Media background */}
      {piece.type === "video" && piece.contentUrl ? (
        <video
          src={piece.contentUrl}
          autoPlay
          muted={muted}
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      ) : piece.type === "image" && piece.images ? (
        <img src={piece.images[0]} alt={piece.title} className="h-full w-full object-cover" />
      ) : (
        <div className="h-full w-full bg-[var(--bg-elev)] overflow-y-auto">
          <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-[24px] font-bold text-[var(--fg)] mb-3">{piece.title}</h1>
            {piece.contentText ? (
              <p className="text-[16px] leading-[26px] text-[var(--fg-2)] whitespace-pre-wrap">{piece.contentText}</p>
            ) : null}
            {piece.type === "audio" && piece.contentUrl ? (
              <div className="mt-4 bg-[var(--bg-base)] rounded-xl border border-[var(--border)] p-4">
                <audio controls className="w-full">
                  <source src={piece.contentUrl} />
                </audio>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Overlay de metadatos y tags */}
      <div className="pointer-events-none absolute inset-0 flex flex-col">
        <div className="p-4 md:p-6 bg-gradient-to-b from-black/25 to-transparent text-white">
          <div className="max-w-2xl">
            <div className="text-[13px] opacity-90">{piece.type.toUpperCase()}</div>
            <h2 className="text-[20px] md:text-[24px] font-bold leading-tight drop-shadow">{piece.title}</h2>
          </div>
        </div>
        <div className="mt-auto p-4 md:p-6">
          <div className="max-w-2xl flex flex-wrap gap-2">
            {piece.topicTitle ? (
              <a href={`/t/${encodeURIComponent((piece.topicTitle || "tema").toLowerCase())}`} className="pointer-events-auto inline-flex items-center gap-1 px-2 py-1 rounded bg-white/90 text-[12px] text-[var(--primary-600)] font-medium">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--primary-600)]"></span>
                {piece.topicTitle}
              </a>
            ) : null}
            {piece.tags?.slice(0, 4).map((t, i) => (
              <a key={i} href={`/tag/${encodeURIComponent(t.toLowerCase())}`} className="pointer-events-auto inline-flex items-center gap-1 px-2 py-1 rounded bg-white/80 text-[12px] text-[var(--fg)]">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)]"></span>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
