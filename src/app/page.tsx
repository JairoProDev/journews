"use client";

import { PiecesByFormat } from "./(feed)/PiecesByFormat";
import { useEffect } from "react";
import { initAnalytics, track } from "@/lib/analytics";

export default function Home() {
  useEffect(() => {
    initAnalytics();
    track("view_home");
  }, []);
  return (
    <div className="grid gap-6">
      <div className="text-center space-y-2">
        <h1 className="text-[32px] leading-[40px] font-bold font-serif text-[var(--fg)]">Tu Feed Personal</h1>
        <p className="text-[16px] leading-[24px] text-[var(--fg-muted)] font-medium">Las noticias que realmente importan, cuando las necesitas</p>
      </div>
      <PiecesByFormat type="all" />
    </div>
  );
}
