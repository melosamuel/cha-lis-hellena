import type { Metadata } from "next";
import Countdown from "@/components/Countdown";
import EventInfo from "@/components/EventInfo";
import SiteNav from "@/components/SiteNav";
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
  return <>
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-30 focus:rounded-full focus:bg-white focus:p-3">Pular para o conteúdo</a>
    <SiteNav showEvent={showEvent} special={special} />
    <main id="conteudo" tabIndex={-1} className="mx-auto max-w-5xl px-4">
    {special && <section id="evento" aria-labelledby="titulo-evento" className="band text-center">
      <h2 id="titulo-evento" className="title mb-4">Quando e onde</h2>
      <div className="card mx-auto max-w-xl"><EventInfo map /></div>
    </section>}
    <section id="inicio" aria-labelledby="titulo-inicio" className="grid items-center gap-4 py-10 text-center md:grid-cols-2">
      <img src={`${art}balloons.svg`} alt="Ursinha de laço rosa segurando balões" width={420} height={375} className="mx-auto h-auto w-3/5 max-w-md md:order-2 md:w-full" />
      <div>
        <p className="font-script text-3xl text-rose">Uma menininha está a caminho...</p>
        <h1 id="titulo-inicio" className="mt-2 font-serif text-5xl font-light uppercase leading-none sm:text-6xl">Chá de bebê <span className="mt-2 block text-rose">da {EVENT.baby}</span></h1>
        <p className="mx-auto mt-5 max-w-sm text-xl">Estamos preparando um dia muito especial para celebrar a chegada da nossa pequena!</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><a href="#confirmar" className="btn">Confirmar presença</a><a href="#presentes" className="btn ghost">{level ? "Escolher os mimos" : "Ver sugestões de presentes"}</a></div>
      </div>
    </section>
    {showEvent && <section id={special ? "contagem" : "evento"} aria-labelledby="titulo-contagem" className="band text-center">
      <h2 id="titulo-contagem" className="title mb-4">{special ? "Contando os dias" : "Quando e onde"}</h2>
      <div className="card mx-auto max-w-xl">
        <img src={`${art}moon.svg`} alt="" width={160} height={154} className="mx-auto" />
        {!special && <div className="mb-6"><EventInfo /></div>}
        {!special && <h3 className="mb-3 text-xl">Contando os dias</h3>}
        <Countdown />
      </div>
    </section>}
    <Invitation level={level} />
    <footer className="pb-12 text-center">
      <img src={`${art}basket.svg`} alt="Ursinha dentro de um cesto com laço" width={260} height={225} loading="lazy" className="mx-auto" />
      <p className="text-xl">Esperamos você com muito carinho.</p><p className="font-script text-5xl text-wine">{EVENT.baby}</p>
    </footer>
  </main>
  </>;
}
