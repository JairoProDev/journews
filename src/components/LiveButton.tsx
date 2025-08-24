"use client";

import { useState } from "react";
import { Radio, X } from "lucide-react";

export function LiveButton() {
  const [isLive, setIsLive] = useState(false);
  const [liveCount, setLiveCount] = useState(3);

  return (
    <div className="flex items-center gap-2">
      {isLive ? (
        <button
          onClick={() => setIsLive(false)}
          className="flex items-center gap-2 px-3 py-2 bg-[var(--danger)] text-white rounded-xl font-medium text-[13px] hover:bg-[var(--danger)]/90 transition-colors"
        >
          <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
          EN VIVO ({liveCount})
          <X size={14} />
        </button>
      ) : (
        <button
          onClick={() => setIsLive(true)}
          className="flex items-center gap-2 px-3 py-2 bg-[var(--bg-elev)] text-[var(--fg-muted)] rounded-xl font-medium text-[13px] hover:bg-[var(--bg-base)] hover:text-[var(--fg)] transition-colors border border-[var(--border)]"
        >
          <Radio size={14} />
          En Vivo
        </button>
      )}
    </div>
  );
}
