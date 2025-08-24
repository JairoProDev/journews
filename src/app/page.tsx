"use client";

import { PiecesByFormat } from "./(feed)/PiecesByFormat";
import { ContextualFeed } from "@/components/ContextualFeed";
import { useEffect } from "react";
import { initAnalytics, track } from "@/lib/analytics";

export default function Home() {
  useEffect(() => {
    initAnalytics();
    track("view_home");
  }, []);
  return (
    <div className="space-y-8">
      {/* Feed Contextual Inteligente - NUESTRA INNOVACIÓN */}
      <ContextualFeed />
      
      {/* Feed Tradicional */}
      <div className="space-y-4">
        <h3 className="text-[24px] leading-[32px] font-bold font-serif text-[var(--fg)]">
          Últimas Noticias
        </h3>
        <PiecesByFormat type="all" />
      </div>
    </div>
  );
}
