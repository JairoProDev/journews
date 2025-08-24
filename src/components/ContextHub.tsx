"use client";

import { useState } from "react";
import { X, Clock, Users, FileText, ExternalLink, ChevronRight } from "lucide-react";
import { StatusPill } from "./StatusPill";
import { TagChip } from "./TagChip";
import { formatRelativeTime } from "@/utils/time";

interface ContextHubProps {
  storyId: string;
  isOpen: boolean;
  onClose: () => void;
}

// Mock story data
const mockStory = {
  id: "elecciones-2025",
  title: "Elecciones Perú 2025",
  summary: "Las elecciones presidenciales de Perú se aproximan con una agenda centrada en economía, seguridad y corrupción.",
  status: "live" as const,
  updatedAt: Date.now() - 1000 * 60 * 30, // 30 min ago
  
  timeline: [
    {
      id: "1",
      date: "2024-12-15",
      title: "Registro de candidatos",
      description: "Cierre del período de inscripción de candidatos presidenciales",
      status: "completed"
    },
    {
      id: "2", 
      date: "2024-12-20",
      title: "Debates presidenciales",
      description: "Primera ronda de debates televisados",
      status: "upcoming"
    },
    {
      id: "3",
      date: "2025-04-10",
      title: "Primera vuelta",
      description: "Elecciones generales - primera vuelta",
      status: "upcoming"
    }
  ],

  sources: [
    {
      id: "1",
      name: "JNE - Jurado Nacional de Elecciones",
      reliability: "high",
      url: "https://jne.gob.pe",
      articlesCount: 12
    },
    {
      id: "2",
      name: "El Comercio",
      reliability: "medium",
      url: "https://elcomercio.pe",
      articlesCount: 8
    }
  ],

  relatedContent: [
    {
      id: "1",
      type: "video",
      title: "Análisis de candidatos 2025",
      creator: "Analista Político",
      views: "1.2M",
      duration: "15:30"
    },
    {
      id: "2", 
      type: "article",
      title: "Propuestas económicas comparadas",
      creator: "Economista Senior",
      readTime: "8 min"
    }
  ]
};

export function ContextHub({ storyId, isOpen, onClose }: ContextHubProps) {
  const [activeTab, setActiveTab] = useState<"resumen" | "cronologia" | "formatos" | "fuentes">("resumen");

  if (!isOpen) return null;

  const tabs = [
    { id: "resumen", label: "Resumen", icon: FileText },
    { id: "cronologia", label: "Cronología", icon: Clock },
    { id: "formatos", label: "Formatos", icon: Users },
    { id: "fuentes", label: "Fuentes", icon: ExternalLink }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="absolute inset-4 bg-[var(--bg-elev)] rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <header className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <div className="flex items-center gap-4">
            <StatusPill status={mockStory.status} />
            <div>
              <h1 className="text-[24px] font-bold text-[var(--fg)] font-serif">{mockStory.title}</h1>
              <p className="text-[14px] text-[var(--fg-muted)]">Actualizado {formatRelativeTime(mockStory.updatedAt)}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[var(--bg-base)] transition-colors"
            aria-label="Cerrar"
          >
            <X size={24} />
          </button>
        </header>

        {/* Tabs */}
        <nav className="flex border-b border-[var(--border)] bg-[var(--bg-base)]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-4 text-[14px] font-medium transition-colors ${
                  activeTab === tab.id
                    ? "text-[var(--primary-600)] border-b-2 border-[var(--primary-600)] bg-[var(--bg-elev)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--bg-elev)]"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "resumen" && (
            <div className="max-w-3xl">
              <h2 className="text-[20px] font-bold mb-4">¿Qué está pasando?</h2>
              <p className="text-[16px] leading-[24px] text-[var(--fg-2)] mb-6">{mockStory.summary}</p>
              
              <h3 className="text-[18px] font-bold mb-4">Puntos clave</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent-green)] mt-2 flex-shrink-0"></div>
                  <span className="text-[15px]">Período de inscripción de candidatos ha finalizado</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent-blue)] mt-2 flex-shrink-0"></div>
                  <span className="text-[15px]">Debates presidenciales programados para diciembre</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[var(--accent-teal)] mt-2 flex-shrink-0"></div>
                  <span className="text-[15px]">Primera vuelta electoral en abril 2025</span>
                </li>
              </ul>
            </div>
          )}

          {activeTab === "cronologia" && (
            <div className="max-w-3xl">
              <h2 className="text-[20px] font-bold mb-6">Cronología de eventos</h2>
              <div className="space-y-6">
                {mockStory.timeline.map((event, index) => (
                  <div key={event.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full ${
                        event.status === "completed" ? "bg-[var(--accent-green)]" : "bg-[var(--fg-muted)]"
                      }`}></div>
                      {index < mockStory.timeline.length - 1 && (
                        <div className="w-px h-12 bg-[var(--border)] mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[13px] text-[var(--fg-muted)] font-medium">{event.date}</span>
                        <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                          event.status === "completed" 
                            ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)]"
                            : "bg-[var(--fg-muted)]/10 text-[var(--fg-muted)]"
                        }`}>
                          {event.status === "completed" ? "Completado" : "Próximamente"}
                        </span>
                      </div>
                      <h3 className="font-bold text-[16px] mb-1">{event.title}</h3>
                      <p className="text-[14px] text-[var(--fg-2)]">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "formatos" && (
            <div className="max-w-4xl">
              <h2 className="text-[20px] font-bold mb-6">Contenido relacionado</h2>
              <div className="grid gap-4">
                {mockStory.relatedContent.map((content) => (
                  <div key={content.id} className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] hover:bg-[var(--bg-base)] transition-colors cursor-pointer">
                    <div className="w-12 h-12 rounded-lg bg-[var(--primary-100)] flex items-center justify-center">
                      {content.type === "video" ? "📹" : "📄"}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[16px] mb-1">{content.title}</h3>
                      <p className="text-[14px] text-[var(--fg-muted)]">{content.creator}</p>
                      <p className="text-[12px] text-[var(--fg-muted)]">
                        {content.type === "video" ? `${content.views} vistas • ${content.duration}` : `${content.readTime} lectura`}
                      </p>
                    </div>
                    <ChevronRight size={20} className="text-[var(--fg-muted)]" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "fuentes" && (
            <div className="max-w-3xl">
              <h2 className="text-[20px] font-bold mb-6">Fuentes verificadas</h2>
              <div className="space-y-4">
                {mockStory.sources.map((source) => (
                  <div key={source.id} className="flex items-center justify-between p-4 rounded-xl border border-[var(--border)]">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        source.reliability === "high" ? "bg-[var(--accent-green)]" : "bg-[var(--warning)]"
                      }`}></div>
                      <div>
                        <h3 className="font-bold text-[16px]">{source.name}</h3>
                        <p className="text-[14px] text-[var(--fg-muted)]">{source.articlesCount} artículos</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[12px] px-2 py-1 rounded-full ${
                        source.reliability === "high" 
                          ? "bg-[var(--accent-green)]/10 text-[var(--accent-green)]"
                          : "bg-[var(--warning)]/10 text-[var(--warning)]"
                      }`}>
                        {source.reliability === "high" ? "Alta confiabilidad" : "Confiabilidad media"}
                      </span>
                      <ExternalLink size={16} className="text-[var(--fg-muted)]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <footer className="flex items-center justify-between p-6 border-t border-[var(--border)] bg-[var(--bg-base)]">
          <div className="flex items-center gap-4">
            <TagChip tag="Política" variant="solid" type="topic" />
            <TagChip tag="Elecciones" variant="ghost" type="tag" />
            <TagChip tag="Perú" variant="ghost" type="tag" />
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-[14px] font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors">
              Silenciar historia
            </button>
            <button className="px-6 py-2 bg-[var(--accent-green)] text-white rounded-xl font-medium hover:bg-[var(--accent-emerald)] transition-colors">
              Seguir historia
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
