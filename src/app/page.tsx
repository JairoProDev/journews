"use client";

import { TikTokStyleFeed } from "@/components/TikTokStyleFeed";
import { useEffect } from "react";
import { initAnalytics, track } from "@/lib/analytics";

export default function Home() {
  useEffect(() => {
    initAnalytics();
    track("view_home");
  }, []);
  return (
    <div className="space-y-4">
      {/* Feed Estilo TikTok - UN POST POR PANTALLA */}
      <div className="space-y-4">
        <h3 className="text-[24px] leading-[32px] font-bold font-serif text-[var(--fg)]">
          Tu Feed Personal
        </h3>
        <TikTokStyleFeed type="all" />
      </div>
    </div>
  );
}
