import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/parisienne";
import "@fontsource/patrick-hand";
import "./globals.css";
import type { Metadata } from "next";
import { EVENT } from "@/lib/event";
const title = `Chá de bebê da ${EVENT.baby}`;
const description = `${EVENT.dateLabel}, às ${EVENT.timeLabel}. Venha celebrar com a gente e confirme sua presença.`;
export const metadata: Metadata = { title, description, openGraph: { title, description, locale: "pt_BR", type: "website" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
