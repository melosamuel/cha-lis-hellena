import Papa from "papaparse";
export type Item = { id: string; name: string; image: string; detail: string };

export function parseCatalog(text: string, columns: string[]): Item[] {
  const { data, errors, meta } = Papa.parse<Record<string, string>>(text.replace(/^\uFEFF/, ""), { header: true, skipEmptyLines: "greedy" });
  if (errors.length || meta.fields?.join() !== columns.join()) throw new Error("CSV inválido");
  const items = data.map((r) => ({
    id: [r.name, r.size].filter(Boolean).join("|"),
    name: r.name?.trim(), image: r.image_url?.trim(),
    detail: r.size ? `Tamanho ${r.size.trim()}` : (r.description ?? "").trim(),
  }));
  if (!items.length || items.some((i) => !i.name || !i.image)) throw new Error("CSV incompleto");
  return [...new Map(items.map((i) => [i.id, i])).values()];
}
