import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Suspense } from "react";
import { Sidebar } from "@/components/Sidebar";
import { BottomNav } from "@/components/BottomNav";
import { ProfileMenu } from "@/components/ProfileMenu";
import { SearchBox } from "@/components/SearchBox";
import { FormatTabs } from "@/components/FormatTabs";
import { LiveButton } from "@/components/LiveButton";
import { Search } from "lucide-react";
import { StatusPill } from "@/components/StatusPill";
// import { AuthProvider } from "@/contexts/AuthContext";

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
        {/* <AuthProvider> */}
          <div className="min-h-screen">
            {/* Desktop Layout */}
            <div className="hidden md:grid md:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_320px] md:h-screen">
              <Sidebar />

              {/* Center Feed */}
              <main className="border-r border-[var(--border)] bg-[var(--bg-base)] overflow-y-auto">
                {/* Buscador y controles */}
                <div className="sticky top-0 z-50 bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)]">
                  <div className="max-w-2xl mx-auto p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex-1">
                        <SearchBox />
                      </div>
                      <LiveButton />
                    </div>
                    <FormatTabs />
                  </div>
                </div>
                
                {/* Feed Contextual Inteligente */}
                <div className="p-6">
                  {children}
                </div>
              </main>

              {/* Right Sidebar */}
              <aside className="hidden xl:block bg-[var(--bg-base)] overflow-y-auto">
                <div className="p-6">
                  {/* Contexto - apilado, sin título ni emojis */}
                  <div className="mb-6">
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--accent-green)]/10 to-[var(--accent-emerald)]/10 border border-[var(--accent-green)]/20 hover:border-[var(--accent-green)]/40 transition-all cursor-pointer group">
                        <StatusPill status="live" />
                        <div className="font-bold text-[15px] mb-1">Elecciones Perú 2025</div>
                        <div className="text-[13px] text-[var(--fg-2)] mb-2">Conteo en tiempo real</div>
                        <div className="text-[11px] text-[var(--fg-muted)]">
                          <span>5 videos • 3 podcasts • 12 artículos</span>
                        </div>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--primary-600)]/10 to-[var(--accent-teal)]/10 border border-[var(--primary-600)]/20 hover:border-[var(--primary-600)]/40 transition-all cursor-pointer group">
                        <StatusPill status="trending" />
                        <div className="font-bold text-[15px] mb-1">Crisis Climática</div>
                        <div className="text-[13px] text-[var(--fg-2)] mb-2">Análisis del cambio climático</div>
                        <div className="text-[11px] text-[var(--fg-muted)]">
                          <span>8 videos • 5 podcasts • 25 artículos</span>
                        </div>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--accent-emerald)]/10 to-[var(--accent-teal)]/10 border border-[var(--accent-emerald)]/20 hover:border-[var(--accent-emerald)]/40 transition-all cursor-pointer group">
                        <StatusPill status="breaking" />
                        <div className="font-bold text-[15px] mb-1">Revolución AI 2024</div>
                        <div className="text-[13px] text-[var(--fg-2)] mb-2">Avances en inteligencia artificial</div>
                        <div className="text-[11px] text-[var(--fg-muted)]">
                          <span>12 videos • 8 podcasts • 18 artículos</span>
                        </div>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--accent-teal)]/10 to-[var(--accent-green)]/10 border border-[var(--accent-teal)]/20 hover:border-[var(--accent-teal)]/40 transition-all cursor-pointer group">
                        <StatusPill status="context" />
                        <div className="font-bold text-[15px] mb-1">Economía Global</div>
                        <div className="text-[13px] text-[var(--fg-2)] mb-2">Mercados y tendencias</div>
                        <div className="text-[11px] text-[var(--fg-muted)]">
                          <span>6 videos • 4 podcasts • 15 artículos</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Última Hora */}
                  <div className="mb-6">
                    <h3 className="text-[18px] font-bold mb-4 text-[var(--fg)]">Última Hora</h3>
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-gradient-to-r from-[var(--danger)]/10 to-[var(--danger)]/5 border border-[var(--danger)]/20 hover:border-[var(--danger)]/40 transition-all cursor-pointer">
                        <StatusPill status="breaking" />
                        <div className="font-bold text-[14px] mb-1">Sismo en Cusco</div>
                        <div className="text-[12px] text-[var(--fg-2)]">Magnitud 5.2 - Sin daños reportados</div>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-gradient-to-r from-[var(--warning)]/10 to-[var(--warning)]/5 border border-[var(--warning)]/20 hover:border-[var(--warning)]/40 transition-all cursor-pointer">
                        <StatusPill status="alert" />
                        <div className="font-bold text-[14px] mb-1">Corte de Agua</div>
                        <div className="text-[12px] text-[var(--fg-2)]">Miraflores - 8:00 AM a 2:00 PM</div>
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
                        <button className="px-3 py-1.5 text-[13px] font-medium bg-[var(--accent-green)] text-white rounded-full hover:bg-[var(--accent-emerald)] transition-colors">
                          Seguir
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>

            {/* Mobile Layout */}
            <div className="md:hidden min-h-screen grid grid-rows-[auto_auto_1fr_auto]">
              {/* Header Mobile */}
              <header className="sticky top-0 z-50 bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)] p-4">
                <div className="flex items-center justify-between">
                  <Link href="/" className="block">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-green)] text-white font-serif font-semibold text-lg tracking-tight">
                      JOURNEWS
                    </div>
                  </Link>
                  {/* <Suspense>
                    <ProfileMenu />
                  </Suspense> */}
                </div>
              </header>
              
              {/* Buscador Mobile - Su propia línea */}
              <div className="bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)] p-4">
                <div className="relative">
                  <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]" />
                  <input 
                    type="text" 
                    placeholder="¿Qué noticia te interesa hoy?"
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-elev)] text-[16px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-[var(--accent-blue)] transition-all"
                  />
                </div>
              </div>
              
              <main className="p-6 pb-28 scroll-pb-24">
                {children}
              </main>
              <BottomNav />
            </div>
          </div>
        {/* </AuthProvider> */}
      </body>
    </html>
  );
}
