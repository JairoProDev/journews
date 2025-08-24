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

        <TikTokStyleFeed type="all" />
      </div>
    </div>
  );
}
