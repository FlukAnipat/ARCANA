// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import {
  findLockedReading, parseReadingHistory, readReadingHistory, readingKey, readingStorageKey, saveFirstReading,
} from "../lib/reading-history";
import { getProfile, tarotCards, type BirthInfo } from "../lib/reading";

const birth: BirthInfo = { nickname: " มิน ", day: 15, month: 8, year: 2538, calendar: "BE" };
const profile = getProfile(birth);

beforeEach(() => localStorage.removeItem(readingStorageKey));

describe("first reading lock", () => {
  it("keys each category by birth date and normalized name, not today's date", () => {
    expect(readingKey(profile, birth, "love")).toBe(readingKey(profile, { ...birth, nickname: "มิน" }, "love"));
    expect(readingKey(profile, birth, "love")).not.toBe(readingKey(profile, birth, "career"));
    expect(readingKey(profile, birth, "love")).not.toBe(readingKey(profile, { ...birth, nickname: "ฟ้า" }, "love"));
  });

  it("rejects incomplete or forged records", () => {
    const key = readingKey(profile, birth, "love");
    expect(parseReadingHistory({ [key]: { category: "love", date: "2026-12-03", cardIds: ["fool", "fool", "sun"] } })).toEqual({});
    expect(parseReadingHistory({ [key]: { category: "love", date: "2026-12-03", cardIds: ["fool", "fake", "sun"] } })).toEqual({});
    expect(parseReadingHistory({ [key]: { category: "love", date: "2026-12-03", cardIds: ["fool"] } })).toEqual({});
  });

  it("persists the first cards and refuses a replacement, while another category can differ", () => {
    const first = saveFirstReading({}, profile, birth, "love", "2026-12-03", tarotCards.slice(0, 3));
    const second = saveFirstReading(first.history, profile, birth, "love", "2026-12-04", tarotCards.slice(3, 6));
    expect(second.reading).toEqual(first.reading);
    expect(findLockedReading(readReadingHistory(), profile, birth, "love")).toEqual(first.reading);
    const career = saveFirstReading(second.history, profile, birth, "career", "2026-12-04", tarotCards.slice(4, 6));
    expect(findLockedReading(career.history, profile, birth, "career")?.cardIds).toEqual(["emperor", "hierophant"]);
    expect(findLockedReading(readReadingHistory(), profile, birth, "love")).toEqual(first.reading);
  });
});
