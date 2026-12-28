export type Level = 0 | 1 | 2 | 3; // 0 = sem parâmetro: tudo opcional
export const parseLevel = (v: unknown): Level => (v === "1" ? 1 : v === "2" ? 2 : v === "3" ? 3 : 0);
export type PerCategory = { diaper: boolean; present: boolean };

// Uma lista que não carregou não é cobrada, para não travar o convidado
export function missingGifts(level: Level, has: PerCategory, failed: PerCategory) {
  const missing: string[] = [];
  if (level >= 1 && !has.diaper && !failed.diaper) missing.push("1 fralda");
  if (level >= 2 && !has.present && !failed.present) missing.push("1 presente");
  return missing;
}
