"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Todos" },
  { href: "/video", label: "Video" },
  { href: "/audio", label: "Audio" },
  { href: "/texto", label: "Texto" },
  { href: "/imagenes", label: "Imágenes" },
];

export function FormatTabs() {
  const pathname = usePathname();
  return (
    <div className="hidden md:flex gap-4 border-b border-[var(--border)]">
      {items.map((it) => {
        const active = pathname === it.href;
        return (
          <Link
            key={it.href}
            href={it.href}
            className={
              "px-3 h-10 inline-flex items-center text-sm border-b-2 " +
              (active
                ? "border-[var(--primary-600)] text-[var(--primary-600)]"
                : "border-transparent text-[var(--fg-2)] hover:text-[var(--fg)]")
            }
          >
            {it.label}
          </Link>
        );
      })}
    </div>
  );
}


