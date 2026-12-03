import { categories, tarotCards, type BirthInfo, type Category, type Profile, type TarotCard } from "./reading";

export const readingStorageKey = "arcana.first-readings.v1";

export type LockedReading = {
  category: Category;
  date: string;
  cardIds: string[];
};

export type ReadingHistory = Record<string, LockedReading>;

export function readingKey(profile: Profile, birth: BirthInfo, category: Category): string {
  return `${profile.birthISO}|${birth.nickname.trim().normalize("NFC").toLocaleLowerCase("th-TH")}|${category}`;
}

export function parseReadingHistory(raw: unknown): ReadingHistory {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const history: ReadingHistory = {};
  const ids = new Set(tarotCards.map((card) => card.id));
  for (const [key, value] of Object.entries(raw)) {
    if (!value || typeof value !== "object" || Array.isArray(value)) continue;
    const reading = value as Partial<LockedReading>;
    const type = categories.find((item) => item.id === reading.category);
    if (!type || !key.endsWith(`|${type.id}`) || typeof reading.date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(reading.date) ||
        !Array.isArray(reading.cardIds) || reading.cardIds.length !== type.count ||
        new Set(reading.cardIds).size !== type.count ||
        !reading.cardIds.every((id) => typeof id === "string" && ids.has(id))) continue;
    history[key] = { category: type.id, date: reading.date, cardIds: reading.cardIds };
  }
  return history;
}

export function readReadingHistory(): ReadingHistory {
  try {
    return parseReadingHistory(JSON.parse(localStorage.getItem(readingStorageKey) ?? "null"));
  } catch {
    return {};
  }
}

export function findLockedReading(history: ReadingHistory, profile: Profile, birth: BirthInfo, category: Category): LockedReading | null {
  return history[readingKey(profile, birth, category)] ?? null;
}

/** Keep the first locally saved reading even if another tab has since written it. */
export function saveFirstReading(
  history: ReadingHistory, profile: Profile, birth: BirthInfo, category: Category, date: string, cards: TarotCard[],
): { history: ReadingHistory; reading: LockedReading } {
  const key = readingKey(profile, birth, category);
  const latest = { ...history, ...readReadingHistory() };
  const existing = latest[key];
  if (existing) return { history: latest, reading: existing };
  const reading: LockedReading = { category, date, cardIds: cards.map((card) => card.id) };
  const updated = { ...latest, [key]: reading };
  try { localStorage.setItem(readingStorageKey, JSON.stringify(updated)); } catch { /* in-memory fallback */ }
  return { history: updated, reading };
}
