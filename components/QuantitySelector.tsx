export default function QuantitySelector({ label, value, onChange }: { label: string; value: number; onChange: (n: number) => void }) {
  const b = "size-12 shrink-0 rounded-full border border-wine/30 bg-white text-2xl text-wine disabled:opacity-40";
  return <div className="flex items-center justify-center gap-1 sm:gap-2" role="group" aria-label={label}>
    <button type="button" className={b} disabled={value === 0} onClick={() => onChange(value - 1)} aria-label={`Diminuir ${label}`}>−</button>
    <output className="min-w-7 text-center text-2xl">{value}</output>
    <button type="button" className={b} onClick={() => onChange(value + 1)} aria-label={`Aumentar ${label}`}>+</button>
  </div>;
}
