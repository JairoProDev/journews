"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tv, Radio, BookOpen, Image, Hash } from "lucide-react";

const formats = [
  { id: "all", label: "Todos", icon: Hash, href: "/" },
  { id: "video", label: "TV", icon: Tv, href: "/tv" },
  { id: "audio", label: "Radio", icon: Radio, href: "/radio" },
  { id: "article", label: "Revista", icon: BookOpen, href: "/noticias" },
  { id: "image", label: "Imágenes", icon: Image, href: "/imagenes" }
];

export function FormatTabs() {
  const pathname = usePathname();
  
  return (
    <div className="sticky top-0 z-40 bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)]">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-1 p-2">
          {formats.map((format) => {
            const Icon = format.icon;
            const isActive = pathname === format.href || 
              (format.id === "all" && pathname === "/") ||
              (format.id !== "all" && pathname.includes(format.id));
            
            return (
              <Link
                key={format.id}
                href={format.href}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-[14px] transition-all ${
                  isActive
                    ? "bg-[var(--accent-green)] text-white shadow-sm"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-elev)]"
                }`}
              >
                <Icon size={16} />
                {format.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}


