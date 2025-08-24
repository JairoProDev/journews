import Link from "next/link";
import { Suspense } from "react";
import { ProfileMenu } from "./ProfileMenu";
import { 
  Home, Tv, Radio, BookOpen, Plus, Bell, MessageCircle, User,
  Users, Hash, Bookmark, Settings
} from "lucide-react";

export function Sidebar() {
  return (
    <aside className="border-r border-[var(--border)] bg-[var(--bg-base)] flex flex-col h-full">
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[var(--primary-600)] to-[var(--accent-green)] text-white font-serif font-semibold text-lg tracking-tight">
              JOURNEWS
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {/* Feed principal */}
          <Link href="/" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--accent-green)]/10 group-hover:bg-[var(--accent-green)]/20 transition-colors">
              <Home size={20} className="text-[var(--accent-green)]" />
            </div>
            <span>Inicio</span>
          </Link>
          <Link href="/siguiendo" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--accent-blue)]/10 group-hover:bg-[var(--accent-blue)]/20 transition-colors">
              <Users size={20} className="text-[var(--accent-blue)]" />
            </div>
            <span>Siguiendo</span>
          </Link>
          <Link href="/explorar" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--accent-indigo)]/10 group-hover:bg-[var(--accent-indigo)]/20 transition-colors">
              <Hash size={20} className="text-[var(--accent-indigo)]" />
            </div>
            <span>Explorar</span>
          </Link>
          
          {/* Separador formatos */}
          <div className="border-t border-[var(--border)] my-4"></div>
          
          {/* Formatos */}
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
            <div className="p-2 rounded-lg bg-[var(--primary-600)]/10 group-hover:bg-[var(--primary-600)]/20 transition-colors">
              <BookOpen size={20} className="text-[var(--primary-600)]" />
            </div>
            <span>Revista</span>
          </Link>
          
          {/* Separador utilidades */}
          <div className="border-t border-[var(--border)] my-4"></div>
          
          {/* Utilidades */}
          <Link href="/guardados" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--accent-sky)]/10 group-hover:bg-[var(--accent-sky)]/20 transition-colors">
              <Bookmark size={20} className="text-[var(--accent-sky)]" />
            </div>
            <span>Guardados</span>
          </Link>
          <Link href="/mensajes" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--accent-blue)]/10 group-hover:bg-[var(--accent-blue)]/20 transition-colors">
              <MessageCircle size={20} className="text-[var(--accent-blue)]" />
            </div>
            <span>Mensajes</span>
          </Link>
          <Link href="/notificaciones" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--accent-blue)]/10 group-hover:bg-[var(--accent-blue)]/20 transition-colors">
              <Bell size={20} className="text-[var(--accent-blue)]" />
            </div>
            <span>Notificaciones</span>
          </Link>
          <Link href="/perfil" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--primary-600)]/10 group-hover:bg-[var(--primary-600)]/20 transition-colors">
              <User size={20} className="text-[var(--primary-600)]" />
            </div>
            <span>Perfil</span>
          </Link>
          <Link href="/configuracion" className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-[var(--bg-elev)] transition-all text-[16px] font-medium group">
            <div className="p-2 rounded-lg bg-[var(--fg-muted)]/10 group-hover:bg-[var(--fg-muted)]/20 transition-colors">
              <Settings size={20} className="text-[var(--fg-muted)]" />
            </div>
            <span>Configuración</span>
          </Link>

          <Link href="/create" className="flex items-center gap-4 px-4 py-3 rounded-xl bg-gradient-to-r from-[var(--accent-green)] to-[var(--accent-emerald)] text-white hover:from-[var(--accent-emerald)] hover:to-[var(--accent-green)] transition-all text-[16px] font-semibold mt-6 shadow-lg">
            <Plus size={20} />
            <span>Crear</span>
          </Link>
        </nav>
        
        <div className="mt-auto pt-4 border-t border-[var(--border)]">
          <Suspense>
            <ProfileMenu />
          </Suspense>
        </div>
      </div>
    </aside>
  );
}
