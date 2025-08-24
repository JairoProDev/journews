"use client";

import { useState } from "react";
import { Hash, Play, Pause } from "lucide-react";
import Link from "next/link";

interface TopicDiscProps {
  topicTitle: string;
  contentCount: number;
  isPlaying?: boolean;
  onTogglePlay?: () => void;
}

export function TopicDisc({ topicTitle, contentCount, isPlaying = false, onTogglePlay }: TopicDiscProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      href={`/t/${encodeURIComponent(topicTitle.toLowerCase())}`}
      className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--bg-base)] transition-colors group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Disc Animation */}
      <div className="relative">
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-[var(--accent-green)] to-[var(--accent-emerald)] flex items-center justify-center text-white font-bold text-[14px] transition-transform ${
          isPlaying ? "animate-spin" : "group-hover:scale-110"
        }`}>
          <Hash size={20} />
        </div>
        
        {/* Play/Pause Overlay */}
        {isHovered && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onTogglePlay?.();
            }}
            className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center text-white"
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
        )}
      </div>

      {/* Topic Info */}
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-[14px] text-[var(--fg)] truncate">
          {topicTitle}
        </div>
        <div className="text-[12px] text-[var(--fg-muted)]">
          {contentCount} piezas de contenido
        </div>
      </div>

      {/* Arrow */}
      <div className="text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
