import type { Metadata } from "next";
import Countdown from "@/components/Countdown";
import EventInfo from "@/components/EventInfo";
import Invitation from "@/components/Invitation";
import { EVENT } from "@/lib/event";
import { parseLevel } from "@/lib/rules";

const art = "/images/decorations/";
type Props = { searchParams: Promise<{ level?: string; special?: string }> };

// No level 3, a prévia do link também não pode revelar data e horário
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  if (parseLevel((await searchParams).level) !== 3) return {};
  const title = `Chá de bebê da ${EVENT.baby}`;
  const description = "Venha celebrar com a gente e confirme sua presença.";
  return { description, openGraph: { title, description, locale: "pt_BR", type: "website" } };
}

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  const level = parseLevel(params.level);
  const showEvent = level !== 3;
  const special = showEvent && params.special === "true";
  return <main className="mx-auto max-w-5xl overflow-x-clip px-4">
    {special && <section className="card mx-auto mt-6 max-w-xl text-center"><EventInfo map /></section>}
    <header className="grid items-center gap-4 py-10 text-center md:grid-cols-2">
      <img src={`${art}balloons.svg`} alt="Ursinha de laço rosa segurando balões" width={420} height={375} className="mx-auto h-auto w-4/5 max-w-md md:order-2 md:w-full" />
      <div>
        <p className="font-script text-3xl text-rose">Uma menininha está a caminho...</p>
        <h1 className="mt-2 font-serif text-5xl font-light uppercase leading-none sm:text-6xl">Chá de bebê <span className="mt-2 block text-rose">da {EVENT.baby}</span></h1>
        <p className="mx-auto mt-5 max-w-sm text-xl">Estamos preparando um dia muito especial para celebrar a chegada da nossa pequena!</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><a href="#confirmar" className="btn">Confirmar presença</a><a href="#presentes" className="btn ghost">{level ? "Escolher os mimos" : "Ver sugestões de presentes"}</a></div>
      </div>
    </header>
    {showEvent && <section className="card mx-auto max-w-xl text-center">
      <img src={`${art}moon.svg`} alt="Ursinha deitada numa lua rosa" width={220} height={211} className="mx-auto" />
      <div className={special ? "" : "border-b border-rose/20 pb-6"}>
        <h2 className="mb-3 text-xl">Contando os dias</h2>
        <Countdown />
      </div>
      {!special && <div className="mt-6"><EventInfo /></div>}
    </section>}
    <Invitation level={level} />
    <footer className="pb-12 text-center">
      <img src={`${art}basket.svg`} alt="Ursinha dentro de um cesto com laço" width={260} height={225} loading="lazy" className="mx-auto" />
      <p className="text-xl">Esperamos você com muito carinho.</p><p className="font-script text-5xl text-wine">{EVENT.baby}</p>
    </footer>
  </main>;
}
