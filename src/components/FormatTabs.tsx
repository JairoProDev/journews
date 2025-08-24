"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "🏠 Inicio" },
  { href: "/video", label: "📺 TV" },
  { href: "/audio", label: "📻 Radio" },
  { href: "/texto", label: "📰 Periódico" },
  { href: "/imagenes", label: "📸 Revista" },
];

export function FormatTabs() {
  const pathname = usePathname();
  return (
    <div className="hidden md:flex gap-1 p-1 bg-[var(--bg-elev)] rounded-xl">
      {items.map((it) => {
        const active = pathname === it.href;
        return (
          <Link
            key={it.href}
            href={it.href}
            className={
              "px-4 py-2 inline-flex items-center text-[14px] font-medium rounded-lg transition-all " +
              (active
                ? "bg-[var(--primary-600)] text-white shadow-md"
                : "text-[var(--fg-2)] hover:text-[var(--fg)] hover:bg-white/50")
            }
          >
            {it.label}
          </Link>
        );
      })}
    </div>
  );
}


