"use client";
import { useState } from "react";
import type { Item } from "@/lib/csv";
import GiftCategory from "./GiftCategory";
import RSVPForm from "./RSVPForm";
import { EVENT } from "@/lib/event";
import { missingGifts, type Level } from "@/lib/rules";
const CATALOGS = [
  { title: "Fraldas", file: "/data/diapers.csv", columns: ["name", "image_url", "size"], layout: "scroll" as const },
  { title: "Presentes para a Lis", file: "/data/presents.csv", columns: ["name", "description", "image_url"], layout: "grid" as const },
];
export default function Invitation({ level }: { level: Level }) {
  const [failed, setFailed] = useState([false, false]);
  const [catalog, setCatalog] = useState<Item[][]>([[], []]);
  const [q, setQ] = useState<Record<string, number>>({});
  const gifts = catalog.flat().filter((i) => q[i.id] > 0).map((i) => ({ name: i.name, quantity: q[i.id] }));
  const has = catalog.map((items) => items.some((i) => q[i.id] > 0));
  const missing = missingGifts(level, { diaper: has[0], present: has[1] }, { diaper: failed[0], present: failed[1] });
  return <>
    <section id="presentes" aria-labelledby="titulo-presentes" className="py-12">
      <p className="eyebrow">Passo 1 de 2{level === 0 && " · opcional"}</p>
      <h2 id="titulo-presentes" className="title">Um carinho para a Lis</h2>
      {level === 0 ? (
        <p className="card mx-auto mt-5 max-w-xl text-center text-xl">Sua presença já é o nosso maior presente! As sugestões abaixo são
        <strong className="my-2 block font-serif text-4xl font-medium text-wine">totalmente opcionais</strong>
        Você é muito bem-vindo(a) para celebrar esse momento especial com a gente, com ou sem presente!</p>
      ) : <p className="card mx-auto mt-5 max-w-xl text-center text-xl">Para confirmar sua presença, escolha pelo menos
        <strong className="my-2 block font-serif text-4xl font-medium text-wine">{level === 1 ? "1 fralda\u00a0*" : "1 fralda\u00a0* e 1 presente\u00a0*"}</strong>
        {level === 1 ? "Os presentes para a Lis são opcionais. " : ""}Vai ser uma alegria celebrar esse momento com você!</p>}
      <p className="mx-auto mt-4 max-w-xl text-center"><b>Nada é comprado pelo site.</b> Toque no + para marcar o que você pretende levar. A lista vai junto na sua confirmação.</p>
      {CATALOGS.map((c, n) => <GiftCategory key={c.file} {...c} quantities={q}
        required={level >= (n === 0 ? 1 : 2)}
        onError={() => setFailed((f) => f.map((x, i) => i === n || x))}
        onLoad={(items) => setCatalog((all) => all.map((a, i) => (i === n ? items : a)))}
        onChange={(id, v) => setQ((s) => ({ ...s, [id]: v }))} />)}
      <p className="mt-4 text-center text-base">Os tamanhos de fralda podem variar de uma marca para outra.</p>
    </section>
    <section id="confirmar" aria-labelledby="titulo-confirmar" className="band"><RSVPForm gifts={gifts} missing={missing} required={level > 0} date={level === 3 ? "" : EVENT.shortDate} /></section>
  </>;
}
