"use client";
import { useState } from "react";
import { EVENT } from "@/lib/event";
import { CATEGORIES, buildMessage, validate, validNumber, whatsappUrl, type Gift, type Guests } from "@/lib/whatsapp";
import QuantitySelector from "./QuantitySelector";
export default function RSVPForm({ gifts }: { gifts: Gift[] }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [guests, setGuests] = useState<Guests>({ adult: [], teen: [], child: [], baby: [] });
  const [tried, setTried] = useState(false);
  const errors = validate({ name, guests });
  const ok = !Object.keys(errors).length;
  const url = ok ? whatsappUrl(EVENT.whatsapp, buildMessage({ name, message, guests, gifts, date: EVENT.shortDate })) : null;
  const configured = validNumber(EVENT.whatsapp);
  const field = (id: string, label: string, value: string, set: (v: string) => void) => <label key={id} className="mt-3 block">{label}
    <input id={id} className="field" value={value} onChange={(e) => set(e.target.value)} required aria-invalid={tried && !!errors[id]} />
    {tried && errors[id] && <span className="text-base text-red-800">{errors[id]}</span>}
  </label>;
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!ok) return document.getElementById(Object.keys(errors)[0])?.focus();
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }
  return <form noValidate onSubmit={submit} className="card mx-auto max-w-xl !rounded-t-[10rem] !border-4 !border-[#cda574]/60 !pt-20">
    <h2 className="title">Você vem?</h2>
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
      <h3 className="text-xl text-wine">Seus presentes (opcional)</h3>
      {gifts.length ? <ul>{gifts.map((g) => <li key={g.name}>{g.name}: {g.quantity}</li>)}</ul>
        : <p>Nenhum selecionado, e está tudo bem. Sua presença é o que importa.</p>}
    </div>
    {tried && !ok && <p role="alert" className="mt-4 text-center text-red-800">Faltam alguns nomes. Confira os campos destacados.</p>}
    <button className="btn mt-5 w-full" disabled={!configured}>Confirmar pelo WhatsApp</button>
    <p className="mt-2 text-center text-base">{configured ? "O WhatsApp abre com a mensagem pronta. A confirmação só chega quando você tocar em Enviar." : "A confirmação ainda não está disponível: o número de WhatsApp precisa ser configurado."}</p>
    {tried && url && <a className="mt-2 block py-3 text-center text-wine underline" href={url} target="_blank" rel="noopener noreferrer">O WhatsApp não abriu? Toque aqui</a>}
  </form>;
}
