import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { FormatTabs } from "@/components/FormatTabs";
import { Suspense } from "react";
import { UserSwitcher } from "@/components/UserSwitcher";
import { BottomNav } from "@/components/BottomNav";
import { Search, Home, Tv, Radio, BookOpen, Plus, Bell, MessageCircle } from "lucide-react";

const inter = Inter({ 
  variable: "--font-sans", 
  subsets: ["latin"], 
  weight: ["300","400","500","600","700","800"] 
});

const newsreader = Newsreader({ 
  variable: "--font-serif", 
  subsets: ["latin"], 
  weight: ["400","500","600","700"] 
});

export const metadata: Metadata = {
  title: "JourNews - El Futuro de las Noticias",
  description: "Red social de noticias premium donde el contenido vive aquí",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${newsreader.variable} font-sans antialiased`}>
        <div className="min-h-screen">
          {/* Desktop Layout */}
          <div className="hidden md:grid md:grid-cols-[280px_1fr_320px] md:h-screen">
            {/* Left Sidebar */}
            <aside className="border-r border-[var(--border)] bg-[var(--bg-base)] overflow-y-auto">
              <div className="p-6">
                <Link href="/" className="block mb-8">
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--primary-600)] text-white font-serif font-semibold text-lg tracking-tight">
                    JOURNEWS
                  </div>
                </Link>
                
                <nav className="space-y-2">
                  <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-colors text-[15px] font-medium">
                    <Home size={20} />
                    Inicio
                  </Link>
                  <Link href="/tv" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-colors text-[15px] font-medium">
                    <Tv size={20} />
                    TV
                  </Link>
                  <Link href="/radio" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-colors text-[15px] font-medium">
                    <Radio size={20} />
                    Radio
                  </Link>
                  <Link href="/noticias" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-colors text-[15px] font-medium">
                    <BookOpen size={20} />
                    Noticias
                  </Link>
                  <Link href="/create" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--primary-600)] text-white hover:bg-[var(--primary-500)] transition-colors text-[15px] font-semibold mt-4">
                    <Plus size={20} />
                    Crear
                  </Link>
                </nav>
              </div>
            </aside>

            {/* Center Feed */}
            <main className="border-r border-[var(--border)] bg-[var(--bg-base)] overflow-y-auto">
              <header className="sticky top-0 z-50 bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)] p-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]" />
                    <input 
                      type="text" 
                      placeholder="Buscar noticias, temas, creadores..."
                      className="w-full pl-10 pr-4 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-elev)] text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--primary-600)] focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-[var(--bg-elev)] rounded-full transition-colors">
                      <Bell size={20} className="text-[var(--fg-2)]" />
                    </button>
                    <button className="p-2 hover:bg-[var(--bg-elev)] rounded-full transition-colors">
                      <MessageCircle size={20} className="text-[var(--fg-2)]" />
                    </button>
                    <Suspense>
                      <UserSwitcher />
                    </Suspense>
                  </div>
                </div>
              </header>
              <div className="p-4">
                {children}
              </div>
            </main>

            {/* Right Sidebar */}
            <aside className="bg-[var(--bg-base)] overflow-y-auto">
              <div className="p-6">
                <div className="mb-6">
                  <h3 className="text-[18px] font-bold mb-4">Tendencias</h3>
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl hover:bg-[var(--bg-elev)] transition-colors cursor-pointer">
                      <div className="text-[13px] text-[var(--fg-muted)]">Tendencia en Perú</div>
                      <div className="font-semibold">#EleccionesPeru</div>
                      <div className="text-[13px] text-[var(--fg-muted)]">15.2K noticias</div>
                    </div>
                    <div className="p-3 rounded-xl hover:bg-[var(--bg-elev)] transition-colors cursor-pointer">
                      <div className="text-[13px] text-[var(--fg-muted)]">Política</div>
                      <div className="font-semibold">Reforma Constitucional</div>
                      <div className="text-[13px] text-[var(--fg-muted)]">8.4K noticias</div>
                    </div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h3 className="text-[18px] font-bold mb-4">Sugerencias</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--bg-elev)] transition-colors">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-600)] flex items-center justify-center text-white font-semibold">
                        M
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-[14px]">Medio Digital</div>
                        <div className="text-[13px] text-[var(--fg-muted)]">@medio_digital</div>
                      </div>
                      <button className="px-3 py-1 text-[13px] font-medium border border-[var(--border)] rounded-full hover:bg-[var(--bg-elev)] transition-colors">
                        Seguir
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden min-h-screen grid grid-rows-[auto_1fr_auto]">
            <header className="sticky top-0 z-50 bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)] p-4">
              <div className="flex items-center gap-3">
                <Link href="/" className="block">
                  <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[var(--primary-600)] text-white font-serif font-semibold text-base tracking-tight">
                    JOURNEWS
                  </div>
                </Link>
                <div className="flex-1 relative">
                  <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]" />
                  <input 
                    type="text" 
                    placeholder="Buscar..."
                    className="w-full pl-9 pr-3 py-2 rounded-full border border-[var(--border)] bg-[var(--bg-elev)] text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--primary-600)] focus:border-transparent"
                  />
                </div>
              </div>
            </header>
            <main className="p-4 pb-24">
              {children}
            </main>
            <BottomNav />
          </div>
        </div>
      </body>
    </html>
  );
}
