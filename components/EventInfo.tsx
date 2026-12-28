import { EVENT } from "@/lib/event";
export default function EventInfo({ map = false }: { map?: boolean }) {
  const [weekday, rest] = EVENT.dateLabel.split(", ");
  const [day, month, year] = rest.split(" de ");
  return <>
    <div className="rounded-2xl bg-wine px-3 py-6 text-white">
      <p className="text-xl">{weekday}</p>
      <p className="font-serif text-4xl font-medium leading-tight sm:text-5xl">{day} de {month}<span className="block text-3xl">de {year}</span></p>
      <p className="mt-3 inline-block rounded-full bg-white px-6 py-1 text-3xl text-wine">às {EVENT.timeLabel}</p>
    </div>
    {map && <>
      <p className="mt-4 text-xl">{EVENT.venue}</p>
      <iframe title={`Mapa: ${EVENT.venue}`} src={EVENT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-2 h-72 w-full rounded-2xl border-0" />
    </>}
    <a className="btn mt-5 gap-2" href={EVENT.maps} target="_blank" rel="noopener noreferrer">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s7-6.5 7-12.5a7 7 0 1 0-14 0C5 15.5 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
      Ver localização e como chegar
    </a>
  </>;
}
