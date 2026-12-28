"use client";
import { useEffect, useState } from "react";
import { EVENT } from "@/lib/event";
export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = now === null ? null : Math.max(0, Math.floor((Date.parse(EVENT.start) - now) / 1000));
  if (s === 0) return <p className="title">Chegou o grande dia!</p>;
  const parts = [["dias", 86400, 1e9], ["horas", 3600, 24], ["minutos", 60, 60], ["segundos", 1, 60]] as const;
  return <div className="grid grid-cols-4 gap-2" role="timer" aria-label="Contagem regressiva">
    {parts.map(([label, size, mod]) => <div key={label} className="rounded-xl border-4 border-double border-rose/30 bg-white py-3 text-center">
      <b className="block text-3xl font-normal tabular-nums">{s === null ? "–" : Math.floor(s / size) % mod}</b><span className="text-sm">{label}</span></div>)}
  </div>;
}
