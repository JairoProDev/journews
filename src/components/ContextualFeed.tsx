"use client";

import { useState } from "react";
import { TrendingUp, Clock, Zap, Target, Users, Globe } from "lucide-react";

interface ContextualTopic {
  id: string;
  title: string;
  status: "live" | "trending" | "breaking" | "context";
  description: string;
  stats: {
    videos: number;
    podcasts: number;
    articles: number;
    creators: number;
  };
  color: string;
  icon: React.ReactNode;
}

const contextualTopics: ContextualTopic[] = [
  {
    id: "elections",
    title: "Elecciones Perú 2025",
    status: "live",
    description: "Sigue el conteo en tiempo real con análisis en vivo",
    stats: { videos: 5, podcasts: 3, articles: 12, creators: 8 },
    color: "from-[var(--accent-green)]/20 to-[var(--accent-emerald)]/20",
    icon: <Clock className="w-4 h-4" />
  },
  {
    id: "climate",
    title: "Crisis Climática Global",
    status: "trending",
    description: "Últimas noticias y análisis del cambio climático",
    stats: { videos: 8, podcasts: 5, articles: 25, creators: 15 },
    color: "from-[var(--primary-600)]/20 to-[var(--accent-teal)]/20",
    icon: <TrendingUp className="w-4 h-4" />
  },
  {
    id: "tech",
    title: "Revolución AI 2024",
    status: "breaking",
    description: "Avances en inteligencia artificial que cambiarán el mundo",
    stats: { videos: 12, podcasts: 8, articles: 18, creators: 22 },
    color: "from-[var(--accent-emerald)]/20 to-[var(--accent-teal)]/20",
    icon: <Zap className="w-4 h-4" />
  },
  {
    id: "economy",
    title: "Economía Global 2024",
    status: "context",
    description: "Mercados, tendencias y análisis económico",
    stats: { videos: 6, podcasts: 4, articles: 15, creators: 12 },
    color: "from-[var(--accent-teal)]/20 to-[var(--accent-green)]/20",
    icon: <Globe className="w-4 h-4" />
  }
];

export function ContextualFeed() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Header Contextual */}
      <div className="text-center space-y-3">
        <h2 className="text-[28px] leading-[36px] font-bold font-serif text-[var(--fg)]">
          Feed Contextual Inteligente
        </h2>
        <p className="text-[16px] leading-[24px] text-[var(--fg-muted)] max-w-2xl mx-auto">
          No solo noticias, sino contexto completo. Entiende la historia completa detrás de cada tema.
        </p>
      </div>

      {/* Topics Contextuales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        {contextualTopics.map((topic) => (
          <div
            key={topic.id}
            className={`p-6 rounded-2xl bg-gradient-to-br ${topic.color} border border-[var(--border)] hover:border-[var(--accent-orange)]/40 transition-all cursor-pointer group hover:shadow-lg`}
            onClick={() => setSelectedTopic(topic.id)}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg bg-white/80 group-hover:bg-white transition-colors`}>
                {topic.icon}
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  topic.status === "live" ? "bg-[var(--accent-green)] animate-pulse" :
                  topic.status === "trending" ? "bg-[var(--primary-600)]" :
                  topic.status === "breaking" ? "bg-[var(--danger)]" :
                  "bg-[var(--accent-teal)]"
                }`}></div>
                <span className={`text-[12px] font-bold uppercase ${
                  topic.status === "live" ? "text-[var(--accent-green)]" :
                  topic.status === "trending" ? "text-[var(--primary-600)]" :
                  topic.status === "breaking" ? "text-[var(--danger)]" :
                  "text-[var(--accent-teal)]"
                }`}>
                  {topic.status === "live" ? "EN VIVO" :
                   topic.status === "trending" ? "TENDENCIA" :
                   topic.status === "breaking" ? "ÚLTIMA HORA" :
                   "CONTEXTO"}
                </span>
              </div>
            </div>
            
            <h3 className="font-bold text-[18px] mb-2 text-[var(--fg)]">{topic.title}</h3>
            <p className="text-[14px] text-[var(--fg-2)] mb-4 leading-relaxed">{topic.description}</p>
            
            <div className="grid grid-cols-2 gap-3 text-[12px] text-[var(--fg-muted)]">
              <div className="flex items-center gap-2">
                <Target className="w-3 h-3" />
                <span>{topic.stats.videos} videos</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3 h-3" />
                <span>{topic.stats.podcasts} podcasts</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3 h-3" />
                <span>{topic.stats.articles} artículos</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3 h-3" />
                <span>{topic.stats.creators} creadores</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-[var(--primary-600)]/10 to-[var(--accent-orange)]/10 border border-[var(--primary-600)]/20">
        <h3 className="text-[20px] font-bold mb-2 text-[var(--fg)]">¿Quieres más contexto?</h3>
        <p className="text-[15px] text-[var(--fg-2)] mb-4">
          Explora temas en profundidad con nuestra función de "Tema Hub" inteligente
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-[var(--accent-green)] to-[var(--accent-emerald)] text-white rounded-xl font-semibold hover:from-[var(--accent-emerald)] hover:to-[var(--accent-green)] transition-all shadow-lg">
          Explorar Temas →
        </button>
      </div>
    </div>
  );
}
