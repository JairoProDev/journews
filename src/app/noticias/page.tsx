"use client";

import { PiecesByFormat } from "../(feed)/PiecesByFormat";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

export default function NoticiasPage() {
  useEffect(() => {
    track("view_noticias");
  }, []);

  return (
    <div className="space-y-4">
      <PiecesByFormat type="mixed_text" />
    </div>
  );
}
