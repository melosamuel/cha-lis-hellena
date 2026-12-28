"use client";
import { useState } from "react";
import type { Item } from "@/lib/csv";
import GiftCategory from "./GiftCategory";
import RSVPForm from "./RSVPForm";
const CATALOGS = [
  { title: "Fraldas", file: "/data/diapers.csv", columns: ["name", "image_url", "size"], layout: "scroll" as const },
  { title: "Presentes para a Lis", file: "/data/presents.csv", columns: ["name", "description", "image_url"], layout: "grid" as const },
];
export default function Invitation() {
  const [catalog, setCatalog] = useState<Item[][]>([[], []]);
  const [q, setQ] = useState<Record<string, number>>({});
  const gifts = catalog.flat().filter((i) => q[i.id] > 0).map((i) => ({ name: i.name, quantity: q[i.id] }));
  return <>
    <section id="presentes" className="py-14">
      <h2 className="title">Um carinho para a Lis</h2>
      <p className="card mx-auto mt-5 max-w-xl text-center text-xl">Sua presença já é o nosso maior presente! As sugestões abaixo são
        <strong className="my-2 block font-serif text-4xl font-medium text-wine">totalmente opcionais</strong>
        Você é muito bem-vindo(a) para celebrar esse momento especial com a gente, com ou sem presente!</p>
      {CATALOGS.map((c, n) => <GiftCategory key={c.file} {...c} quantities={q}
        onLoad={(items) => setCatalog((all) => all.map((a, i) => (i === n ? items : a)))}
        onChange={(id, v) => setQ((s) => ({ ...s, [id]: v }))} />)}
      <p className="mt-4 text-center text-base">Os tamanhos de fralda podem variar de uma marca para outra.</p>
    </section>
    <section id="confirmar" className="py-10"><RSVPForm gifts={gifts} /></section>
  </>;
}
