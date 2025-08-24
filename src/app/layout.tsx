import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { FormatTabs } from "@/components/FormatTabs";
import { Suspense } from "react";
import { UserSwitcher } from "@/components/UserSwitcher";
import { BottomNav } from "@/components/BottomNav";
import { Search } from "lucide-react";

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
        <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
          <header className="sticky top-0 z-[100] border-b border-[var(--border)] bg-[var(--bg-base)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--bg-base)]/90">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--primary-600)] text-white font-serif font-semibold text-lg tracking-tight">
                  JOURNEWS
                </div>
              </Link>
              
              <div className="hidden md:flex items-center gap-6">
                <nav className="flex gap-6 text-[15px] font-medium">
                  <Link href="/" className="hover:text-[var(--primary-600)] transition-colors">Inicio</Link>
                  <Link href="/video" className="hover:text-[var(--primary-600)] transition-colors">TV</Link>
                  <Link href="/audio" className="hover:text-[var(--primary-600)] transition-colors">Radio</Link>
                  <Link href="/texto" className="hover:text-[var(--primary-600)] transition-colors">Periódico</Link>
                  <Link href="/imagenes" className="hover:text-[var(--primary-600)] transition-colors">Revista</Link>
                </nav>
                <div className="flex items-center gap-3">
                  <button className="p-2 hover:bg-[var(--bg-elev)] rounded-full transition-colors">
                    <Search size={20} className="text-[var(--fg-2)]" />
                  </button>
                  <Link href="/create" className="px-4 py-2 bg-[var(--primary-600)] text-white rounded-full font-medium hover:bg-[var(--primary-500)] transition-colors">
                    Crear
                  </Link>
                </div>
              </div>
              
              <div className="md:hidden">
                <Suspense>
                  <UserSwitcher />
                </Suspense>
              </div>
              
              <div className="hidden md:block">
                <Suspense>
                  <UserSwitcher />
                </Suspense>
              </div>
            </div>
          </header>
          
          <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 py-6">
            <div className="hidden md:block mb-6">
              <FormatTabs />
            </div>
            {children}
          </main>
          
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
