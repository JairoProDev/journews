"use client";

import { PiecesByFormat } from "../(feed)/PiecesByFormat";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

export default function TvPage() {
  useEffect(() => {
    track("view_tv");
  }, []);

  return (
    <div className="space-y-4">
      <PiecesByFormat type="video" />
    </div>
  );
}
