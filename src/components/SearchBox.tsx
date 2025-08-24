"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Hash, MapPin, User, Calendar, Briefcase } from "lucide-react";

interface SearchSuggestion {
  id: string;
  text: string;
  type: "tema" | "persona" | "lugar" | "fecha" | "organizacion";
  count?: number;
}

const mockSuggestions: SearchSuggestion[] = [
  { id: "1", text: "Elecciones Perú 2025", type: "tema", count: 234 },
  { id: "2", text: "Crisis climática", type: "tema", count: 156 },
  { id: "3", text: "Pedro Castillo", type: "persona", count: 89 },
  { id: "4", text: "Lima", type: "lugar", count: 412 },
  { id: "5", text: "Cusco", type: "lugar", count: 78 },
  { id: "6", text: "Congreso de la República", type: "organizacion", count: 167 },
  { id: "7", text: "Universidad Nacional Mayor", type: "organizacion", count: 45 },
  { id: "8", text: "Revolución AI 2024", type: "tema", count: 234 },
];

export function SearchBox() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const getIcon = (type: SearchSuggestion["type"]) => {
    switch (type) {
      case "tema": return <Hash size={14} className="text-[var(--accent-green)]" />;
      case "persona": return <User size={14} className="text-[var(--accent-blue)]" />;
      case "lugar": return <MapPin size={14} className="text-[var(--accent-teal)]" />;
      case "fecha": return <Calendar size={14} className="text-[var(--warning)]" />;
      case "organizacion": return <Briefcase size={14} className="text-[var(--accent-indigo)]" />;
    }
  };

  const getTypeLabel = (type: SearchSuggestion["type"]) => {
    switch (type) {
      case "tema": return "Tema";
      case "persona": return "Persona";
      case "lugar": return "Lugar";
      case "fecha": return "Fecha";
      case "organizacion": return "Organización";
    }
  };

  useEffect(() => {
    if (query.length >= 2) {
      // Filter suggestions based on query
      const filtered = mockSuggestions.filter(s => 
        s.text.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6);
      setSuggestions(filtered);
      setShowSuggestions(true);
      setSelectedIndex(-1);
    } else {
      setShowSuggestions(false);
      setSuggestions([]);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current && 
        !inputRef.current.contains(event.target as Node) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex(prev => prev < suggestions.length - 1 ? prev + 1 : prev);
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSuggestionClick(suggestions[selectedIndex]);
        } else {
          handleSearch();
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.text);
    setShowSuggestions(false);
    // Navigate to search results
    window.location.href = `/search?q=${encodeURIComponent(suggestion.text)}&type=${suggestion.type}`;
  };

  const handleSearch = () => {
    if (query.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
    }
  };

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search size={24} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--fg-muted)]" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.length >= 2 && setShowSuggestions(true)}
          placeholder="¿Qué noticia te interesa hoy?"
          className="w-full pl-14 pr-20 py-4 rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-elev)] text-[16px] focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] focus:border-[var(--accent-blue)] transition-all"
          autoComplete="off"
        />
        <button 
          onClick={handleSearch}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[var(--accent-blue)] text-white rounded-xl font-medium hover:bg-[var(--accent-indigo)] transition-colors" 
          aria-label="Buscar"
        >
          <Search size={20} />
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-[var(--bg-elev)] border border-[var(--border)] rounded-xl shadow-lg z-50 overflow-hidden"
        >
          <div className="p-2 text-[12px] text-[var(--fg-muted)] uppercase tracking-wide font-semibold border-b border-[var(--border)]">
            Sugerencias
          </div>
          {suggestions.map((suggestion, index) => (
            <button
              key={suggestion.id}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[var(--bg-base)] transition-colors ${
                index === selectedIndex ? "bg-[var(--bg-base)]" : ""
              }`}
            >
              {getIcon(suggestion.type)}
              <div className="flex-1">
                <div className="font-medium text-[14px] text-[var(--fg)]">{suggestion.text}</div>
                <div className="text-[12px] text-[var(--fg-muted)]">
                  {getTypeLabel(suggestion.type)}
                  {suggestion.count && ` • ${suggestion.count} artículos`}
                </div>
              </div>
            </button>
          ))}
          
          {query && (
            <button
              onClick={handleSearch}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[var(--primary-100)] transition-colors border-t border-[var(--border)]"
            >
              <Search size={14} className="text-[var(--primary-600)]" />
              <div>
                <div className="font-medium text-[14px] text-[var(--primary-600)]">
                  Buscar "{query}"
                </div>
                <div className="text-[12px] text-[var(--fg-muted)]">
                  Ver todos los resultados
                </div>
              </div>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
