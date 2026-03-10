import type { CulturalItem } from "@/types";

function ScoreBar({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  const color = pct >= 70 ? "#f59e0b" : pct >= 40 ? "#6b7280" : "#ef4444";
  return (
    <div className="flex items-center gap-2 mt-2">
      <div className="flex-1 h-1 bg-stone-700 rounded-full overflow-hidden">
        <div style={{ width: `${pct}%`, backgroundColor: color }} className="h-full rounded-full transition-all duration-500" />
      </div>
      <span className="text-xs" style={{ color }}>{pct}%</span>
    </div>
  );
}

const TYPE_ICON: Record<string, string> = { book: "📚", movie: "🎬", event: "🎪" };
const TYPE_LABEL: Record<string, string> = { book: "Libro", movie: "Película", event: "Evento" };

export default function Card({ item, onClick }: { item: CulturalItem; onClick: (i: CulturalItem) => void }) {
  return (
    <div onClick={() => onClick(item)}
      className="bg-stone-900 border border-stone-700 rounded-xl overflow-hidden cursor-pointer hover:border-amber-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-900/20 flex flex-col">
      <div className="h-44 bg-stone-800 relative overflow-hidden flex-shrink-0">
        {item.cover ? (
          <img src={item.cover} alt={item.title} className="w-full h-full object-cover opacity-90" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">{TYPE_ICON[item.type]}</div>
        )}
        <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 rounded-full text-xs text-amber-400 border border-amber-800">
          {TYPE_LABEL[item.type]}
        </div>
        {item.aiScore !== undefined && (
          <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/80 border border-amber-600 flex items-center justify-center text-xs font-bold text-amber-400">
            {Math.round(item.aiScore * 10)}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-stone-100 leading-tight mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-xs text-stone-500 mb-2">
          {item.author || item.venue || ""}{item.year ? ` · ${item.year}` : ""}
        </p>
        <p className="text-xs text-stone-400 line-clamp-3 flex-1">{item.description}</p>
        {item.aiScore !== undefined && <ScoreBar score={item.aiScore} />}
        {item.aiReason && <p className="text-xs text-amber-600/70 mt-1 italic line-clamp-1">{item.aiReason}</p>}
      </div>
    </div>
  );
}
