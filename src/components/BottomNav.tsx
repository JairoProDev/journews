"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Video, AudioLines, Images, Type, PlusCircle } from "lucide-react";

const items = [
  { href: "/", label: "Todos", icon: Home },
  { href: "/video", label: "Video", icon: Video },
  { href: "/audio", label: "Audio", icon: AudioLines },
  { href: "/texto", label: "Texto", icon: Type },
  { href: "/imagenes", label: "Imágenes", icon: Images },
  { href: "/create", label: "Crear", icon: PlusCircle },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-[var(--border)] bg-[var(--bg-elev)] h-16 flex items-center justify-around">
      {items.map((it) => {
        const active = pathname === it.href;
        const Icon = it.icon;
        return (
          <Link key={it.href} href={it.href} className="flex flex-col items-center justify-center gap-1 text-[12px] leading-[16px]">
            <Icon size={20} color={active ? "var(--primary-600)" : "var(--fg-2)"} />
            <span className={active ? "text-[var(--primary-600)]" : "text-[var(--fg-2)]"}>{it.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}


