// Sem menu hambúrguer: em telas estreitas, as âncoras menos importantes somem
export default function SiteNav({ showEvent, special }: { showEvent: boolean; special: boolean }) {
  const home = { href: "#inicio", label: "Início", show: "hidden min-[480px]:block" };
  const event = { href: "#evento", label: "Data e local", show: "hidden min-[360px]:block" };
  const links = [
    ...(special ? [event, home] : showEvent ? [home, event] : [home]),
    { href: "#presentes", label: "Presentes", show: "" },
    { href: "#confirmar", label: "Confirmar", show: "" },
  ];
  return <header className="sticky top-0 z-20 border-b border-rose/20 bg-white/95">
    <nav aria-label="Seções do convite">
      <ul className="mx-auto flex max-w-5xl justify-center gap-2 px-2 py-2">
        {links.map((l) => <li key={l.href} className={l.show}>
          <a href={l.href} className={`btn whitespace-nowrap !px-3 text-base sm:!px-6 ${l.href === "#confirmar" ? "" : "ghost"}`}>{l.label}</a>
        </li>)}
      </ul>
    </nav>
  </header>;
}
