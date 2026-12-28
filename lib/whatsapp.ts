export const CATEGORIES = [["adult","Adultos","Adulto"],["teen","Jovens","Jovem"],["child","Crianças","Criança"],["baby","Bebês","Bebê"]] as const;
export type Category = (typeof CATEGORIES)[number][0];
export type Guests = Record<Category, string[]>;
export type Gift = { name: string; quantity: number };
export type Rsvp = { name: string; message: string; guests: Guests; gifts: Gift[]; date: string };

export function validate({ name, guests }: Pick<Rsvp, "name" | "guests">) {
  const errors: Record<string, string> = {};
  if (!name.trim()) errors.name = "Escreva o seu nome.";
  for (const [key, , label] of CATEGORIES)
    guests[key].forEach((g, i) => { if (!g.trim()) errors[`${key}-${i}`] = `Escreva o nome: ${label} ${i + 1}.`; });
  return errors;
}

export function buildMessage({ name, message, guests, gifts, date }: Rsvp) {
  const people = CATEGORIES.flatMap(([key, , label]) =>
    guests[key].filter((g) => g.trim()).map((g) => `- ${g.trim()} (${label})`));
  const isAlone = people.length === 0;
  const chosen = gifts.filter((g) => g.quantity > 0);
  const total = people.length + 1;
  return [
    "Oi, papai e mamãe! 💕",
    ["✅ *Estou confirmando a presença de:*", `- ${name.trim()} (eu)`, ...people].join("\n"),
    `👥 Total: ${total} ${total === 1 ? "pessoa" : "pessoas"}`,
    message.trim() && `💌 *Recadinho:*\n${message.trim()}`,
    chosen.length && [
      `🎁 *E também ${isAlone ? "desejo" : "desejamos"} entregar estes presentes:*`,
      ...chosen.map((g) => `- ${g.name}: ${g.quantity} ${g.quantity === 1 ? "unidade" : "unidades"}`),
    ].join("\n"),
    `🧸 Neste dia especial, pode contar com a ${isAlone ? "minha" : "nossa"} presença!${date ? ` Até dia ${date}!` : ""} 🎀`,
  ].filter(Boolean).join("\n\n");
}

export const validNumber = (n: string) => /^55\d{10,11}$/.test(n);
export const whatsappUrl = (n: string, text: string) =>
  validNumber(n) ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : null;
