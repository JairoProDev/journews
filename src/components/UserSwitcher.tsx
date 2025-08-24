"use client";
import { useEffect, useState } from "react";

const KEY = "jn_user";

export function UserSwitcher() {
  const [handle, setHandle] = useState("");
  useEffect(() => {
    const saved = localStorage.getItem(KEY) || "demo_creator";
    setHandle(saved);
  }, []);
  useEffect(() => {
    if (!handle) return;
    localStorage.setItem(KEY, handle);
  }, [handle]);
  return (
    <div className="flex items-center gap-2 text-sm">
      <input
        className="h-9 w-[150px] rounded-[var(--radius-md)] border border-[var(--border)] px-2 bg-[var(--bg-elev)]"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
        placeholder="tu_handle"
        title="Handle local (simula login)"
      />
      <a className="text-[var(--fg-muted)] hover:underline" href={`/u/${handle || "demo_creator"}`}>Perfil</a>
    </div>
  );
}


