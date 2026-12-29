// Data, hora e local vêm do arquivo .env (o Next só embute referências escritas por extenso)
function need(name: string, value: string | undefined) {
  if (!value) throw new Error(`Falta ${name} no arquivo .env`);
  return value;
}
const date = need("NEXT_PUBLIC_EVENT_DATE", process.env.NEXT_PUBLIC_EVENT_DATE);
const time = need("NEXT_PUBLIC_EVENT_TIME", process.env.NEXT_PUBLIC_EVENT_TIME);
const offset = need("NEXT_PUBLIC_EVENT_UTC_OFFSET", process.env.NEXT_PUBLIC_EVENT_UTC_OFFSET);
const start = `${date}T${time}:00${offset}`;
if (Number.isNaN(Date.parse(start))) throw new Error("Data, hora ou fuso inválidos no .env (AAAA-MM-DD, HH:MM, -03:00)");

const day = new Date(`${date}T12:00:00Z`);
const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", ...options }).format(day);
const long = format({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const [hour, minute] = time.split(":");

export const EVENT = {
  baby: "Lis Hellena",
  start,
  dateLabel: long[0].toUpperCase() + long.slice(1),
  timeLabel: `${hour}h${minute === "00" ? "" : minute}`,
  shortDate: format({ day: "2-digit", month: "2-digit" }),
  venue: need("NEXT_PUBLIC_EVENT_VENUE", process.env.NEXT_PUBLIC_EVENT_VENUE),
  maps: need("NEXT_PUBLIC_EVENT_MAPS_URL", process.env.NEXT_PUBLIC_EVENT_MAPS_URL),
  mapEmbed: need("NEXT_PUBLIC_EVENT_MAPS_EMBED_URL", process.env.NEXT_PUBLIC_EVENT_MAPS_EMBED_URL),
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
};
