"use client";

import { PiecesByFormat } from "../(feed)/PiecesByFormat";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

export default function RadioPage() {
  useEffect(() => {
    track("view_radio");
  }, []);

  return (
    <div className="space-y-4">
      <PiecesByFormat type="audio" />
    </div>
  );
}
