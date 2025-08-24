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
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Feed · Todos</h1>
      <PiecesByFormat type="all" />
    </div>
  );
}
