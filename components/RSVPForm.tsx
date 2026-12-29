"use client";
import { useRef, useState } from "react";
import { EVENT } from "@/lib/event";
import { CATEGORIES, buildMessage, validate, validNumber, whatsappUrl, type Gift, type Guests } from "@/lib/whatsapp";
import QuantitySelector from "./QuantitySelector";
export default function RSVPForm({ gifts, missing, required, date }: { gifts: Gift[]; missing: string[]; required: boolean; date: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [guests, setGuests] = useState<Guests>({ adult: [], teen: [], child: [], baby: [] });
  const [tried, setTried] = useState(false);
  const errors = validate({ name, guests });
  const ok = !Object.keys(errors).length;
  const url = ok && !missing.length ? whatsappUrl(EVENT.whatsapp, buildMessage({ name, message, guests, gifts, date })) : null;
  const configured = validNumber(EVENT.whatsapp);
  const field = (id: string, label: string, value: string, set: (v: string) => void) => <label key={id} className="mt-3 block">{label}
    <input id={id} className="field" value={value} onChange={(e) => set(e.target.value)} required aria-invalid={tried && !!errors[id]} />
    {tried && errors[id] && <span className="text-base text-red-800">{errors[id]}</span>}
  </label>;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!ok) return document.getElementById(Object.keys(errors)[0])?.focus();
    if (missing.length) return dialog.current?.showModal();
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }
  return <form noValidate onSubmit={submit} className="card mx-auto max-w-xl !rounded-t-[10rem] !border-4 !border-[#cda574]/60 !pt-20">
    <p className="eyebrow">Passo 2 de 2</p>
    <h2 id="titulo-confirmar" className="title">Confirme sua presença</h2>
    {field("name", "Seu nome", name, setName)}
    <p className="mt-6 rounded-2xl bg-blush p-3 text-center">As quantidades abaixo são referentes aos acompanhantes, além de você.</p>
    {CATEGORIES.map(([key, plural, single]) => <fieldset key={key} className="mt-4 border-b border-rose/20 pb-4">
      <legend className="sr-only">{plural}</legend>
      <div className="flex items-center justify-between gap-2"><span aria-hidden>{plural}</span>
        <QuantitySelector label={plural} value={guests[key].length} onChange={(n) => setGuests((g) => ({ ...g, [key]: Array.from({ length: n }, (_, i) => g[key][i] ?? "") }))} /></div>
      {guests[key].map((v, i) => field(`${key}-${i}`, `Nome: ${single} ${i + 1}`, v, (t) => setGuests((g) => ({ ...g, [key]: g[key].map((x, j) => (j === i ? t : x)) }))))}
    </fieldset>)}
    <label className="mt-5 block">Deixe uma mensagem para os papais (opcional)
      <textarea className="field" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} /></label>
    <div className="mt-5 rounded-2xl border border-dashed border-rose p-4" aria-live="polite">
      <h3 className="text-xl text-wine">{required ? "Seus mimos" : "Seus presentes (opcional)"}</h3>
      {gifts.length ? <ul>{gifts.map((g) => <li key={g.name}>{g.name}: {g.quantity}</li>)}</ul>
        : <p>{required ? "Nenhum mimo selecionado ainda." : "Nenhum selecionado, e está tudo bem. Sua presença é o que importa."}</p>}
      {missing.length > 0 && <p className="mt-2 text-red-800">Ainda falta: {missing.join(" e ")}.</p>}
      <a href="#presentes" className="inline-block min-h-11 py-2 text-wine underline">{gifts.length ? "Alterar presentes" : "Escolher presentes"}</a>
    </div>
    {tried && !ok && <p role="alert" className="mt-4 text-center text-red-800">Faltam alguns nomes. Confira os campos destacados.</p>}
    <button className="btn mt-5 w-full" disabled={!configured}>Confirmar pelo WhatsApp</button>
    <p className="mt-2 text-center text-base">{configured ? "O WhatsApp abre com a mensagem pronta. A confirmação só chega quando você tocar em Enviar." : "A confirmação ainda não está disponível: o número de WhatsApp precisa ser configurado."}</p>
    {tried && url && <a className="mt-2 block py-3 text-center text-wine underline" href={url} target="_blank" rel="noopener noreferrer">O WhatsApp não abriu? Toque aqui</a>}
    <dialog ref={dialog} aria-labelledby="aviso" className="card m-auto w-[min(90vw,24rem)] !bg-white text-center text-plum backdrop:bg-plum/60">
      <h2 id="aviso" className="font-serif text-3xl text-wine">Faltam os mimos</h2>
      <p className="mt-2">Para confirmar, escolha pelo menos {missing.join(" e ")}.</p>
      <button type="button" className="btn mt-4" onClick={() => { dialog.current?.close(); document.getElementById(missing[0] === "1 fralda" ? "categoria-scroll" : "categoria-grid")?.scrollIntoView(); }}>Voltar e escolher os mimos</button>
    </dialog>
  </form>;
}
