"use client";
import { useState } from "react";
import type { UserProfile } from "@/types";

const ALL_TAGS = [
  "Filosofía", "Literatura", "Ciencia ficción", "Historia", "Arte contemporáneo",
  "Cine de autor", "Política", "Psicología", "Física cuántica", "Música clásica",
  "Jazz", "Arquitectura", "Economía", "Antropología", "Poesía", "Teatro",
  "Tecnología", "Naturaleza", "Gastronomía", "Viajes",
];
const AVOID_TAGS = [
  "Romance", "Terror", "Acción", "Entretenimiento mainstream",
  "Reality shows", "Deportes", "Thriller comercial", "Comedia romántica",
];
const LEVEL_OPTIONS = ["Divulgativo", "Intermedio", "Académico / Especializado"];

function TagButton({ label, selected, color, onClick }: { label: string; selected: boolean; color: "interest" | "avoid"; onClick: () => void }) {
  const base = "px-3 py-1.5 text-xs border rounded-full transition-all duration-200 cursor-pointer";
  const styles = {
    interest: selected ? `${base} bg-amber-400 text-stone-900 border-amber-400` : `${base} text-stone-400 border-stone-600 hover:border-amber-400 hover:text-amber-400`,
    avoid: selected ? `${base} bg-red-500 text-white border-red-500` : `${base} text-stone-400 border-stone-600 hover:border-red-400 hover:text-red-400`,
  };
  return <button className={styles[color]} onClick={onClick}>{color === "avoid" && selected ? "✕ " : ""}{label}</button>;
}

export default function ProfileSetup({ onSave }: { onSave: (p: UserProfile) => void }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({ interests: [], avoid: [], level: "Intermedio", city: "Buenos Aires" });

  const toggle = (field: "interests" | "avoid", tag: string) => {
    setProfile((p) => ({
      ...p,
      [field]: p[field].includes(tag) ? p[field].filter((t) => t !== tag) : [...p[field], tag],
    }));
  };

  const steps = [
    {
      title: "¿Qué te apasiona?",
      subtitle: "Seleccioná todos los temas que te interesan",
      content: (
        <div className="flex flex-wrap gap-2">
          {ALL_TAGS.map((t) => <TagButton key={t} label={t} selected={profile.interests.includes(t)} color="interest" onClick={() => toggle("interests", t)} />)}
        </div>
      ),
    },
    {
      title: "¿Qué querés evitar?",
      subtitle: "Marcá los géneros o temas que NO te interesan",
      content: (
        <div className="flex flex-wrap gap-2">
          {AVOID_TAGS.map((t) => <TagButton key={t} label={t} selected={profile.avoid.includes(t)} color="avoid" onClick={() => toggle("avoid", t)} />)}
        </div>
      ),
    },
    {
      title: "¿Qué nivel preferís?",
      subtitle: "Define la complejidad del contenido sugerido",
      content: (
        <div className="flex flex-col gap-3">
          {LEVEL_OPTIONS.map((l) => (
            <button key={l} onClick={() => setProfile((p) => ({ ...p, level: l }))}
              className={`p-4 border rounded-xl text-left transition-all ${profile.level === l ? "border-amber-500 bg-amber-500/10 text-amber-400" : "border-stone-700 text-stone-400 hover:border-stone-500"}`}>
              <span className="font-semibold">{l}</span>
            </button>
          ))}
          <div className="mt-2">
            <label className="text-stone-400 text-sm block mb-2">Ciudad (para eventos)</label>
            <input value={profile.city} onChange={(e) => setProfile((p) => ({ ...p, city: e.target.value }))}
              className="w-full bg-stone-800 border border-stone-600 rounded-lg px-3 py-2 text-stone-100 text-sm focus:outline-none focus:border-amber-500" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-stone-950 flex items-center justify-center p-6">
      <div className="max-w-xl w-full">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🧭</div>
          <h1 className="text-3xl font-bold text-amber-400" style={{ fontFamily: "Georgia, serif" }}>Explorador Cultural</h1>
          <p className="text-stone-400 text-sm mt-2">Configurá tu perfil intelectual</p>
        </div>
        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-all ${i <= step ? "bg-amber-500" : "bg-stone-700"}`} />
          ))}
        </div>
        <div className="bg-stone-900 border border-stone-700 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-stone-100 mb-1">{steps[step].title}</h2>
          <p className="text-stone-400 text-sm mb-6">{steps[step].subtitle}</p>
          {steps[step].content}
          <div className="flex justify-between mt-8">
            {step > 0 ? (
              <button onClick={() => setStep((s) => s - 1)} className="px-4 py-2 text-stone-400 hover:text-stone-200 text-sm">← Atrás</button>
            ) : <div />}
            {step < steps.length - 1 ? (
              <button onClick={() => setStep((s) => s + 1)} disabled={step === 0 && !profile.interests.length}
                className="px-6 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-900 font-semibold rounded-lg text-sm transition-colors">
                Siguiente →
              </button>
            ) : (
              <button onClick={() => onSave(profile)} className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold rounded-lg text-sm transition-colors">
                Explorar →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
