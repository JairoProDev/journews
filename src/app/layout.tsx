import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { FormatTabs } from "@/components/FormatTabs";
import { Suspense } from "react";
import { UserSwitcher } from "@/components/UserSwitcher";
import { BottomNav } from "@/components/BottomNav";
import { Search, Home, Tv, Radio, BookOpen, Plus, Bell, MessageCircle, User } from "lucide-react";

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
                <div className="flex items-center justify-between mb-8">
                  <Link href="/">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-green)] text-white font-serif font-semibold text-lg tracking-tight">
                      JOURNEWS
                    </div>
                  </Link>
                </div>
                
                <nav className="space-y-3">
                  <Link href="/" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
                    <div className="p-2 rounded-lg bg-[var(--accent-green)]/10 group-hover:bg-[var(--accent-green)]/20 transition-colors">
                      <Home size={20} className="text-[var(--accent-green)]" />
                    </div>
                    <span>Inicio</span>
                  </Link>
                  <Link href="/tv" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
                    <div className="p-2 rounded-lg bg-[var(--accent-emerald)]/10 group-hover:bg-[var(--accent-emerald)]/20 transition-colors">
                      <Tv size={20} className="text-[var(--accent-emerald)]" />
                    </div>
                    <span>TV</span>
                  </Link>
                  <Link href="/radio" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
                    <div className="p-2 rounded-lg bg-[var(--accent-teal)]/10 group-hover:bg-[var(--accent-teal)]/20 transition-colors">
                      <Radio size={20} className="text-[var(--accent-teal)]" />
                    </div>
                    <span>Radio</span>
                  </Link>
                  <Link href="/noticias" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
                    <div className="p2 rounded-lg bg-[var(--primary-600)]/10 group-hover:bg-[var(--primary-600)]/20 transition-colors">
                      <BookOpen size={20} className="text-[var(--primary-600)]" />
                    </div>
                    <span>Revista</span>
                  </Link>
                  
                  {/* Separador */}
                  <div className="border-t border-[var(--border)] my-4"></div>
                  
                  {/* Perfil y Social */}
                  <div className="space-y-3">
                    <Link href="/perfil" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
                      <div className="p-2 rounded-lg bg-[var(--primary-600)]/10 group-hover:bg-[var(--primary-600)]/20 transition-colors">
                        <User size={20} className="text-[var(--primary-600)]" />
                      </div>
                      <span>Perfil</span>
                    </Link>
                    <Link href="/mensajes" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
                      <div className="p-2 rounded-lg bg-[var(--accent-green)]/10 group-hover:bg-[var(--accent-green)]/20 transition-colors">
                        <MessageCircle size={20} className="text-[var(--accent-green)]" />
                      </div>
                      <span>Mensajes</span>
                    </Link>
                    <Link href="/notificaciones" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--accent-green)]/10 group-hover:bg-[var(--accent-green)]/20 transition-all text-[16px] font-medium group">
                      <div className="p-2 rounded-lg bg-[var(--accent-green)]/10 group-hover:bg-[var(--accent-green)]/20 transition-colors">
                        <Bell size={20} className="text-[var(--accent-green)]" />
                      </div>
                      <span>Notificaciones</span>
                    </Link>
                  </div>
                  
                  <Link href="/create" className="flex items-center gap-4 px-4 py-3 rounded-xl bg-gradient-to-r from-[var(--accent-green)] to-[var(--accent-emerald)] text-white hover:from-[var(--accent-emerald)] hover:to-[var(--accent-green)] transition-all text-[16px] font-semibold mt-6 shadow-lg">
                    <Plus size={20} />
                    <span>Crear</span>
                  </Link>
                </nav>
              </div>
            </aside>

            {/* Center Feed */}
            <main className="border-r border-[var(--border)] bg-[var(--bg-base)] overflow-y-auto">
              {/* Buscador Prominente - Su propia línea */}
              <div className="sticky top-0 z-50 bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)] p-6">
                <div className="max-w-2xl mx-auto">
                  <div className="relative">
                    <Search size={24} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]" />
                    <input 
                      type="text" 
                      placeholder="¿Qué noticia te interesa hoy? Busca por tema, creador o palabra clave..."
                      className="w-full pl-14 pr-6 py-4 rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-elev)] text-[16px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)] focus:border-[var(--accent-green)] transition-all"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-2 bg-[var(--accent-green)] text-white rounded-xl font-medium hover:bg-[var(--accent-emerald)] transition-colors">
                      Buscar
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Feed Contextual Inteligente */}
              <div className="p-6">
                {children}
              </div>
            </main>

            {/* Right Sidebar */}
            <aside className="bg-[var(--bg-base)] overflow-y-auto">
              <div className="p-6">
                {/* Feed Contextual Inteligente - INNOVACIÓN PROPIA */}
                <div className="mb-8">
                  <h3 className="text-[20px] font-bold mb-4 text-[var(--fg)]">🎯 Contexto Inteligente</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--accent-green)]/10 to-[var(--accent-emerald)]/10 border border-[var(--accent-green)]/20 hover:border-[var(--accent-green)]/40 transition-all cursor-pointer group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--accent-green)] animate-pulse"></div>
                        <span className="text-[11px] text-[var(--accent-green)] font-semibold">EN VIVO</span>
                      </div>
                      <div className="font-bold text-[13px] mb-1">Elecciones Perú 2025</div>
                      <div className="text-[11px] text-[var(--fg-2)] mb-2">Conteo en tiempo real</div>
                      <div className="text-[10px] text-[var(--fg-muted)]">
                        <span>5 videos • 3 podcasts • 12 artículos</span>
                      </div>
                    </div>
                    
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--primary-600)]/10 to-[var(--accent-teal)]/10 border border-[var(--primary-600)]/20 hover:border-[var(--primary-600)]/40 transition-all cursor-pointer group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--primary-600)]"></div>
                        <span className="text-[11px] text-[var(--primary-600)] font-semibold">TENDENCIA</span>
                      </div>
                      <div className="font-bold text-[13px] mb-1">Crisis Climática</div>
                      <div className="text-[11px] text-[var(--fg-2)] mb-2">Análisis del cambio climático</div>
                      <div className="text-[10px] text-[var(--fg-muted)]">
                        <span>8 videos • 5 podcasts • 25 artículos</span>
                      </div>
                    </div>
                    
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--accent-emerald)]/10 to-[var(--accent-teal)]/10 border border-[var(--accent-emerald)]/20 hover:border-[var(--accent-emerald)]/40 transition-all cursor-pointer group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]"></div>
                        <span className="text-[11px] text-[var(--accent-emerald)] font-semibold">BREAKING</span>
                      </div>
                      <div className="font-bold text-[13px] mb-1">Revolución AI 2024</div>
                      <div className="text-[11px] text-[var(--fg-2)] mb-2">Avances en inteligencia artificial</div>
                      <div className="text-[10px] text-[var(--fg-muted)]">
                        <span>12 videos • 8 podcasts • 18 artículos</span>
                      </div>
                    </div>
                    
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--accent-teal)]/10 to-[var(--accent-green)]/10 border border-[var(--accent-teal)]/20 hover:border-[var(--accent-teal)]/40 transition-all cursor-pointer group">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--accent-teal)]"></div>
                        <span className="text-[11px] text-[var(--accent-teal)] font-semibold">CONTEXTO</span>
                      </div>
                      <div className="font-bold text-[13px] mb-1">Economía Global</div>
                      <div className="text-[11px] text-[var(--fg-2)] mb-2">Mercados y tendencias</div>
                      <div className="text-[10px] text-[var(--fg-muted)]">
                        <span>6 videos • 4 podcasts • 15 artículos</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Última Hora - Nuevo Componente */}
                <div className="mb-6">
                  <h3 className="text-[18px] font-bold mb-4 text-[var(--fg)]">🚨 Última Hora</h3>
                  <div className="space-y-3">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--danger)]/10 to-[var(--danger)]/5 border border-[var(--danger)]/20 hover:border-[var(--danger)]/40 transition-all cursor-pointer">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--danger)] animate-pulse"></div>
                        <span className="text-[11px] text-[var(--danger)] font-semibold">BREAKING</span>
                      </div>
                      <div className="font-bold text-[13px] mb-1">Sismo en Cusco</div>
                      <div className="text-[11px] text-[var(--fg-2)]">Magnitud 5.2 - Sin daños reportados</div>
                    </div>
                    
                    <div className="p-3 rounded-xl bg-gradient-to-r from-[var(--warning)]/10 to-[var(--warning)]/5 border border-[var(--warning)]/20 hover:border-[var(--warning)]/40 transition-all cursor-pointer">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--warning)]"></div>
                        <span className="text-[11px] text-[var(--warning)] font-semibold">ALERTA</span>
                      </div>
                      <div className="font-bold text-[13px] mb-1">Corte de Agua</div>
                      <div className="text-[11px] text-[var(--fg-2)]">Miraflores - 8:00 AM a 2:00 PM</div>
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
                <Suspense>
                  <UserSwitcher />
                </Suspense>
              </div>
            </header>
            
            {/* Buscador Mobile - Su propia línea */}
            <div className="bg-[var(--bg-base)]/95 backdrop-blur border-b border-[var(--border)] p-4">
              <div className="relative">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]" />
                                  <input 
                    type="text" 
                    placeholder="¿Qué noticia te interesa hoy?"
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-elev)] text-[16px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-green)] focus:border-[var(--accent-green)] transition-all"
                  />
              </div>
            </div>
            
            <main className="p-6 pb-28">
              {children}
            </main>
            <BottomNav />
          </div>
        </div>
      </body>
    </html>
  );
}
