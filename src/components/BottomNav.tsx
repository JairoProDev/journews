"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Tv, Radio, BookOpen, User, Plus } from "lucide-react";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const items = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/tv", label: "TV", icon: Tv },
  { href: "/radio", label: "Radio", icon: Radio },
  { href: "/noticias", label: "Revista", icon: BookOpen },
  { href: "/perfil", label: "Perfil", icon: User, dynamic: true },
];

export function BottomNav() {
  const pathname = usePathname();
  const [userHandle, setUserHandle] = useState("perfil");
  const { isVisible } = useScrollDirection();
  
  useEffect(() => {
    const handle = localStorage.getItem("jn_user") || "demo_creator";
    setUserHandle(handle);
  }, []);
  
  return (
    <nav className={`md:hidden fixed bottom-0 left-0 right-0 border-t border-[var(--border)] bg-[var(--bg-base)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg-base)]/90 h-20 safe-area-pb flex items-center justify-around transition-transform duration-300 ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}>
      {items.slice(0, 2).map((it) => {
        const href = it.dynamic ? `/u/${userHandle}` : it.href;
        const active = pathname === href || (it.href === "/" && pathname === "/");
        const Icon = it.icon;
        return (
          <Link key={it.href} href={href} className="flex flex-col items-center justify-center gap-2 text-[12px] leading-[16px] font-medium py-2">
            <div className={`p-3 rounded-full transition-all ${active ? 'bg-[var(--primary-600)] text-white shadow-md' : 'text-[var(--fg-2)] hover:bg-[var(--bg-elev)]'}`}>
              <Icon size={20} />
            </div>
            <span className={active ? "text-[var(--primary-600)]" : "text-[var(--fg-2)]"}>{it.label}</span>
          </Link>
        );
      })}
      
      {/* Centro - Botón Crear */}
      <Link href="/create" className="flex flex-col items-center justify-center gap-2 text-[12px] leading-[16px] font-medium py-2">
        <div className="p-4 rounded-full bg-gradient-to-r from-[var(--accent-green)] to-[var(--accent-emerald)] text-white shadow-lg hover:shadow-xl transition-all">
          <Plus size={24} />
        </div>
        <span className="text-[var(--accent-green)] font-semibold">Crear</span>
      </Link>
      
      {items.slice(2).map((it) => {
        const href = it.dynamic ? `/u/${userHandle}` : it.href;
        const active = pathname === href;
        const Icon = it.icon;
        return (
          <Link key={it.href} href={href} className="flex flex-col items-center justify-center gap-2 text-[12px] leading-[16px] font-medium py-2">
            <div className={`p-3 rounded-full transition-all ${active ? 'bg-[var(--primary-600)] text-white shadow-md' : 'text-[var(--fg-2)] hover:bg-[var(--bg-elev)]'}`}>
              <Icon size={20} />
            </div>
            <span className={active ? "text-[var(--primary-600)]" : "text-[var(--fg-2)]"}>{it.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}


