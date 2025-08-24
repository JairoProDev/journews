"use client";

import { useState, useRef, useEffect } from "react";
import { User, Settings, HelpCircle, LogOut, ChevronDown } from "lucide-react";

export function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [userHandle, setUserHandle] = useState("demo_creator");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = localStorage.getItem("jn_user") || "demo_creator";
    setUserHandle(handle);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleProfileSwitch = (newHandle: string) => {
    localStorage.setItem("jn_user", newHandle);
    setUserHandle(newHandle);
    setIsOpen(false);
    window.location.reload();
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-xl hover:bg-[var(--bg-elev)] transition-all"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white font-semibold text-sm">
          {userHandle[0].toUpperCase()}
        </div>
        <ChevronDown size={16} className={`text-[var(--fg-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-[var(--bg-elev)] border border-[var(--border)] rounded-xl shadow-lg z-50">
          {/* Profile Info */}
          <div className="p-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white font-semibold">
                {userHandle[0].toUpperCase()}
              </div>
              <div>
                <div className="font-semibold text-[var(--fg)]">{userHandle}</div>
                <div className="text-[13px] text-[var(--fg-muted)]">@{userHandle}</div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <a
              href={`/u/${userHandle}`}
              className="flex items-center gap-3 px-4 py-2 text-[14px] hover:bg-[var(--bg-base)] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <User size={16} className="text-[var(--fg-muted)]" />
              <span>Mi Perfil</span>
            </a>
            <a
              href="/configuracion"
              className="flex items-center gap-3 px-4 py-2 text-[14px] hover:bg-[var(--bg-base)] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Settings size={16} className="text-[var(--fg-muted)]" />
              <span>Configuración</span>
            </a>
            <a
              href="/ayuda"
              className="flex items-center gap-3 px-4 py-2 text-[14px] hover:bg-[var(--bg-base)] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <HelpCircle size={16} className="text-[var(--fg-muted)]" />
              <span>Ayuda</span>
            </a>
          </div>

          {/* Switch User (Dev) */}
          <div className="border-t border-[var(--border)] py-2">
            <div className="px-4 py-1 text-[12px] text-[var(--fg-muted)] uppercase tracking-wide">
              Cambiar Usuario (Demo)
            </div>
            {["demo_creator", "verified_journalist", "news_outlet"].map((handle) => (
              <button
                key={handle}
                onClick={() => handleProfileSwitch(handle)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-[14px] hover:bg-[var(--bg-base)] transition-colors ${
                  userHandle === handle ? 'bg-[var(--primary-100)] text-[var(--primary-600)]' : ''
                }`}
              >
                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white text-[10px] font-semibold">
                  {handle[0].toUpperCase()}
                </div>
                <span>{handle}</span>
              </button>
            ))}
          </div>

          {/* Logout */}
          <div className="border-t border-[var(--border)] py-2">
            <button
              onClick={() => {
                localStorage.removeItem("jn_user");
                setIsOpen(false);
                window.location.reload();
              }}
              className="w-full flex items-center gap-3 px-4 py-2 text-[14px] text-[var(--danger)] hover:bg-[var(--danger)]/10 transition-colors"
            >
              <LogOut size={16} />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
