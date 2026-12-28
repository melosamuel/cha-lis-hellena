import test from "node:test";
import assert from "node:assert/strict";
import { buildMessage, validate, whatsappUrl } from "../lib/whatsapp.ts";
const none = () => ({ adult: [], teen: [], child: [], baby: [] });
const base = { name: "Ana", message: "  ", guests: none(), gifts: [], date: "28/02" };

test("sozinho sem presentes", () => {
  const m = buildMessage(base);
  assert.match(m, /minha presença/);
  assert.doesNotMatch(m, /presentes|\n\n\n/);
});
test("sozinho com presentes; zeros ficam de fora", () => {
  const m = buildMessage({ ...base, gifts: [{ name: "Body", quantity: 1 }, { name: "Meias", quantity: 0 }] });
  assert.match(m, /desejo entregar[\s\S]*Body: 1 unidade\n/);
  assert.doesNotMatch(m, /Meias/);
});
test("com acompanhantes", () => {
  const guests = { adult: ["Bia"], teen: ["Caio"], child: ["Duda"], baby: ["Eli"] };
  const m = buildMessage({ ...base, guests, gifts: [{ name: "Fralda G", quantity: 3 }] });
  for (const s of ["Bia (Adulto)", "Caio (Jovem)", "Duda (Criança)", "Eli (Bebê)", "desejamos", "nossa presença", "Fralda G: 3 unidades"]) assert.ok(m.includes(s), s);
});
test("validação", () => {
  assert.deepEqual(Object.keys(validate({ name: " ", guests: { ...none(), child: [""] } })), ["name", "child-0"]);
});
test("URL codificada e número inválido", () => {
  const text = "Olá & até\nlogo #1";
  assert.equal(new URL(whatsappUrl("5521995971971", text)).searchParams.get("text"), text);
  assert.equal(whatsappUrl("", text), null);
});
