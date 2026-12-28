import Countdown from "@/components/Countdown";
import Invitation from "@/components/Invitation";
import { EVENT } from "@/lib/event";
const [weekday, rest] = EVENT.dateLabel.split(", ");
const [day, month, year] = rest.split(" de ");
const dayMonth = `${day} de ${month}`;
const art = "/images/decorations/";
export default function Page() {
  return <main className="mx-auto max-w-5xl overflow-x-clip px-4">
    <header className="grid items-center gap-4 py-10 text-center md:grid-cols-2">
      <img src={`${art}balloons.svg`} alt="Ursinha de laço rosa segurando balões" width={420} height={375} className="mx-auto h-auto w-4/5 max-w-md md:order-2 md:w-full" />
      <div>
        <p className="font-script text-3xl text-rose">Uma menininha está a caminho...</p>
        <h1 className="mt-2 font-serif text-5xl font-light uppercase leading-none sm:text-6xl">Chá de bebê <span className="mt-2 block text-rose">da {EVENT.baby}</span></h1>
        <p className="mx-auto mt-5 max-w-sm text-xl">Estamos preparando um dia muito especial para celebrar a chegada da nossa pequena!</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><a href="#confirmar" className="btn">Confirmar presença</a><a href="#presentes" className="btn ghost">Ver sugestões de presentes</a></div>
      </div>
    </header>
    <section className="card mx-auto max-w-xl text-center">
      <img src={`${art}moon.svg`} alt="Ursinha deitada numa lua rosa" width={220} height={211} className="mx-auto" />
      <div className="border-b border-rose/20 pb-6">
        <h2 className="mb-3 text-xl">Contando os dias</h2>
        <Countdown />
      </div>
      <div className="mt-6 rounded-2xl bg-wine px-3 py-6 text-white">
        <p className="text-xl">{weekday}</p>
        <p className="font-serif text-4xl font-medium leading-tight sm:text-5xl">{dayMonth}<span className="block text-3xl">de {year}</span></p>
        <p className="mt-3 inline-block rounded-full bg-white px-6 py-1 text-3xl text-wine">às {EVENT.timeLabel}</p>
      </div>
      <a className="btn mt-5 gap-2" href={EVENT.maps} target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s7-6.5 7-12.5a7 7 0 1 0-14 0C5 15.500 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.5"/></svg>
        Ver localização e como chegar
      </a>
    </section>
    <Invitation />
    <footer className="pb-12 text-center">
      <img src={`${art}basket.svg`} alt="Ursinha dentro de um cesto com laço" width={260} height={225} loading="lazy" className="mx-auto" />
      <p className="text-xl">Esperamos você com muito carinho.</p><p className="font-script text-5xl text-wine">{EVENT.baby}</p>
    </footer>
  </main>;
}
