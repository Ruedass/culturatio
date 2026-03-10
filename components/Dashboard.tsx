"use client";
import { useState, useEffect, useCallback } from "react";
import type { CulturalItem, UserProfile } from "@/types";
import Card from "./Card";
import Modal from "./Modal";

const TABS = [
  { id: "all", label: "Todo", icon: "✦" },
  { id: "book", label: "Libros", icon: "📚" },
  { id: "movie", label: "Cine", icon: "🎬" },
  { id: "event", label: "Eventos", icon: "🎪" },
];

export default function Dashboard({ profile, onEditProfile }: { profile: UserProfile; onEditProfile: () => void }) {
  const [activeTab, setActiveTab] = useState("all");
  const [items, setItems] = useState<CulturalItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [scoring, setScoring] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CulturalItem | null>(null);
  const [error, setError] = useState("");

  const fetchAll = useCallback(async (q = "") => {
    setLoading(true);
    setError("");
    try {
      const booksQ = q || profile.interests.slice(0, 3).join(" ");
      const [books, movies, events] = await Promise.all([
        fetch(`/api/books?q=${encodeURIComponent(booksQ)}`).then((r) => r.json()).catch(() => []),
        fetch(`/api/movies?q=${encodeURIComponent(q)}`).then((r) => r.json()).catch(() => []),
        fetch(`/api/events?city=${encodeURIComponent(profile.city)}`).then((r) => r.json()).catch(() => []),
      ]);
      const all: CulturalItem[] = [...books, ...movies, ...events];
      setItems(all);
      setLoading(false);

      if (all.length > 0) {
        setScoring(true);
        const scored = await fetch("/api/score", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: all, profile }),
        }).then((r) => r.json()).catch(() => all);
        setItems(scored);
        setScoring(false);
      }
    } catch (e) {
      setError("Error cargando contenido.");
      setLoading(false);
    }
  }, [profile]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const filtered = items.filter((i) => activeTab === "all" || i.type === activeTab);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* Header */}
      <header className="border-b border-stone-800 px-6 py-4 flex items-center justify-between sticky top-0 bg-stone-950/95 backdrop-blur z-10">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧭</span>
          <span className="font-bold text-amber-400 text-lg" style={{ fontFamily: "Georgia, serif" }}>Explorador Cultural</span>
        </div>
        <div className="flex items-center gap-3">
          {scoring && <span className="text-xs text-amber-500 animate-pulse">🤖 Analizando con IA…</span>}
          <button onClick={onEditProfile} className="text-xs text-stone-400 hover:text-stone-200 border border-stone-700 px-3 py-1.5 rounded-full transition-colors">
            ⚙ Perfil
          </button>
        </div>
      </header>

      {/* Profile chips */}
      <div className="px-6 py-3 border-b border-stone-800 flex flex-wrap gap-2 items-center">
        <span className="text-xs text-stone-500">Tu perfil:</span>
        {profile.interests.slice(0, 5).map((t) => (
          <span key={t} className="text-xs px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-800/50 rounded-full">{t}</span>
        ))}
        {profile.avoid.slice(0, 3).map((t) => (
          <span key={t} className="text-xs px-2 py-0.5 bg-red-500/10 text-red-400 border border-red-800/50 rounded-full">✕ {t}</span>
        ))}
      </div>

      {/* Search + tabs */}
      <div className="px-6 py-4">
        <div className="flex gap-3 mb-4">
          <input value={query} onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchAll(query)}
            placeholder="Buscar libros, películas, temas…"
            className="flex-1 bg-stone-900 border border-stone-700 rounded-xl px-4 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500"
          />
          <button onClick={() => fetchAll(query)} className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold rounded-xl text-sm transition-colors">
            Buscar
          </button>
        </div>
        <div className="flex gap-2">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${activeTab === t.id ? "bg-amber-500 text-stone-900 font-semibold" : "text-stone-400 hover:text-stone-200"}`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="px-6 pb-12">
        {error && <div className="text-red-400 text-sm py-4 text-center">{error}</div>}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-stone-400 text-sm">Buscando contenido cultural…</p>
          </div>
        ) : (
          <>
            <p className="text-stone-500 text-sm mb-4">
              {filtered.length} resultados · {scoring ? "ordenando por afinidad…" : "ordenados por afinidad con tu perfil"}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filtered.map((item) => (
                <Card key={`${item.type}-${item.id}`} item={item} onClick={setSelected} />
              ))}
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-20 text-stone-500">
                <div className="text-4xl mb-3">🔍</div>
                <p>No hay resultados para esta búsqueda.</p>
              </div>
            )}
          </>
        )}
      </main>
      {selected && <Modal item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
