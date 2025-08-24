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
    <div className="space-y-4">
      <PiecesByFormat type="all" />
    </div>
  );
}
