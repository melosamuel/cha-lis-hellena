"use client";
import { useEffect, useRef, useState } from "react";
import { parseCatalog, type Item } from "@/lib/csv";
import QuantitySelector from "./QuantitySelector";

type Props = {
  title: string; file: string; columns: string[]; layout: "grid" | "scroll"; required: boolean; onError: () => void;
  quantities: Record<string, number>; onLoad: (items: Item[]) => void; onChange: (id: string, n: number) => void;
};
const ROWS_INITIAL = 2; // linhas visíveis no início
const ROWS_STEP = 4;    // linhas adicionadas a cada "Ver mais"

export default function GiftCategory({ title, file, columns, layout, required, onError, quantities, onLoad, onChange }: Props) {
  const [items, setItems] = useState<Item[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [rows, setRows] = useState(ROWS_INITIAL);
  const [cols, setCols] = useState(2);
  const listRef = useRef<HTMLUListElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);
  const listId = `lista-${file.replace(/[^a-z]/gi, "")}`;

  useEffect(() => {
    fetch(file).then((r) => { if (!r.ok) throw new Error(); return r.text(); })
      .then((t) => { const list = parseCatalog(t, columns); setItems(list); onLoad(list); })
      .catch(() => { setFailed(true); onError(); });
  }, []); // carrega uma vez

  // Descobre quantas colunas o CSS realmente desenhou, para calcular as linhas visíveis
  useEffect(() => {
    const el = listRef.current;
    if (!el || layout !== "grid") return;
    const measure = () => setCols(Math.max(1, getComputedStyle(el).gridTemplateColumns.split(" ").length));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [items, layout]);

  // Setas e dica só aparecem quando há itens fora da tela
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setOverflows(el.scrollWidth > el.clientWidth + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, [items]);
  const move = (direction: number) => scrollRef.current?.scrollBy({ left: direction * 170 });
  const picked = (id: string) => ((quantities[id] ?? 0) > 0 ? "ring-2 ring-wine" : "");

  const body = (i: Item) => <>
    <img src={i.image} alt={`Ilustração: ${i.name}`} width={128} height={128} />
    <h4 className="mt-2 text-xl">{i.name}</h4>
    <p className="mb-3 flex-1 text-base">{i.detail}</p>
    <QuantitySelector label={i.name} value={quantities[i.id] ?? 0} onChange={(n) => onChange(i.id, n)} />
    {(quantities[i.id] ?? 0) > 0 && <p className="mt-2 text-base text-wine">✓ Marcado</p>}
  </>;

  const shown = items && layout === "grid" ? items.slice(0, rows * cols) : items ?? [];
  const hasMore = !!items && layout === "grid" && shown.length < items.length;

  return <div id={`categoria-${layout}`} className="mt-10">
    <h3 className="mb-4 text-center font-serif text-3xl font-medium text-wine">{title}{required && <><span aria-hidden="true"> *</span><span className="block font-sans text-base">* Obrigatório: escolha pelo menos 1</span></>}</h3>
    {failed ? <p role="alert" className="card text-center">Não conseguimos carregar esta lista agora. Recarregue a página. Você pode confirmar presença mesmo assim.</p>
      : !items ? <p className="text-center">Carregando sugestões…</p>
      : layout === "scroll" ? <>
        {overflows && <div className="mb-2 flex items-center justify-center gap-3">
          <button type="button" className="btn ghost !px-5" onClick={() => move(-1)} aria-label={`${title}: anteriores`}>‹</button>
          <span className="text-base">Deslize para ver mais</span>
          <button type="button" className="btn ghost !px-5" onClick={() => move(1)} aria-label={`${title}: próximas`}>›</button>
        </div>}
        <div ref={scrollRef} role="region" aria-label={`Lista de ${title}`} tabIndex={0}
          className="-mx-4 snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 pb-6 pt-1 [scrollbar-width:thin]">
          <ul id={listId} className="mx-auto flex w-max gap-4">
            {items.map((i) => <li key={i.id} className={`card flex w-[9.5rem] shrink-0 snap-start flex-col items-center !px-2 text-center sm:w-44 ${picked(i.id)}`}>{body(i)}</li>)}
          </ul>
        </div>
      </>
      : <>
        <ul id={listId} ref={listRef} className="grid grid-cols-[repeat(auto-fill,minmax(148px,1fr))] gap-3 sm:grid-cols-4">
          {shown.map((i) => <li key={i.id} className={`card flex flex-col items-center !px-2 text-center ${picked(i.id)}`}>{body(i)}</li>)}
        </ul>
        {hasMore && <button type="button" className="btn ghost mx-auto mt-5" aria-controls={listId}
          onClick={() => setRows((r) => r + ROWS_STEP)}>Ver mais presentes ({items.length - shown.length})</button>}
      </>}
  </div>;
}
