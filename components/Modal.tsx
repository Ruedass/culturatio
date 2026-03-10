import type { CulturalItem } from "@/types";

const TYPE_LABEL: Record<string, string> = { book: "Libro", movie: "Película", event: "Evento" };

function ScoreBar({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  const color = pct >= 70 ? "#f59e0b" : pct >= 40 ? "#6b7280" : "#ef4444";
  return (
    <div className="flex items-center gap-2 mt-1">
      <div className="flex-1 h-1.5 bg-stone-700 rounded-full overflow-hidden">
        <div style={{ width: `${pct}%`, backgroundColor: color }} className="h-full rounded-full" />
      </div>
      <span className="text-xs font-bold" style={{ color }}>{pct}%</span>
    </div>
  );
}

export default function Modal({ item, onClose }: { item: CulturalItem; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80" onClick={onClose}>
      <div className="bg-stone-900 border border-stone-700 rounded-2xl max-w-lg w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-stone-400 hover:text-white text-xl">✕</button>
        <div className="flex gap-4">
          {item.cover && (
            <img src={item.cover} alt={item.title} className="w-24 h-36 object-cover rounded-lg flex-shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <span className="text-xs text-amber-500 uppercase tracking-wider">{TYPE_LABEL[item.type]}</span>
            <h2 className="text-xl font-bold text-stone-100 mt-1 leading-tight">{item.title}</h2>
            <p className="text-stone-400 text-sm mt-1">{item.author || item.venue || ""}</p>
            {item.rating && <p className="text-amber-400 text-sm mt-1">⭐ {item.rating}</p>}
            {item.date && <p className="text-stone-400 text-sm mt-1">📅 {item.date}</p>}
            {item.city && <p className="text-stone-400 text-sm">📍 {item.city}</p>}
          </div>
        </div>
        <p className="text-stone-300 text-sm mt-4 leading-relaxed">{item.description}</p>
        {item.aiScore !== undefined && (
          <div className="mt-4 p-3 bg-stone-800 rounded-lg border border-stone-700">
            <p className="text-xs text-amber-500 font-semibold mb-1">MATCH CON TU PERFIL</p>
            <ScoreBar score={item.aiScore} />
            {item.aiReason && <p className="text-xs text-stone-400 mt-2 italic">{item.aiReason}</p>}
          </div>
        )}
        {item.link && item.link !== "#" && (
          <a href={item.link} target="_blank" rel="noreferrer"
            className="mt-4 block text-center py-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold rounded-lg text-sm transition-colors">
            Ver más →
          </a>
        )}
      </div>
    </div>
  );
}
