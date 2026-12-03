import { describe, expect, it } from "vitest";
import { categories, drawCards, formatThaiDate, getProfile, getReadingSummary, getReadingText, tarotCards, todayInThailand, validateBirth, type BirthInfo } from "../lib/reading";

const birth: BirthInfo = { nickname: "มิน", day: 15, month: 8, year: 2538, calendar: "BE" };

describe("birth date", () => {
  it("converts Thai year and derives weekday, zodiac and life path", () => {
    expect(getProfile(birth)).toMatchObject({
      birthISO: "1995-08-15", dayName: "อังคาร", zodiac: "สิงห์",
      element: "ไฟ", lifePath: 2,
    });
  });

  it("rejects invalid calendar dates and future years", () => {
    expect(validateBirth({ ...birth, day: 30, month: 2 })).not.toBeNull();
    expect(validateBirth({ ...birth, day: 29, month: 2, year: 2567 })).toBeNull();
    expect(validateBirth({ ...birth, day: 29, month: 2, year: 2566 })).not.toBeNull();
    expect(validateBirth({ ...birth, year: 3000 })).not.toBeNull();
  });

  it("handles zodiac boundaries", () => {
    expect(getProfile({ ...birth, day: 19, month: 4 }).zodiac).toBe("เมษ");
    expect(getProfile({ ...birth, day: 20, month: 4 }).zodiac).toBe("พฤษภ");
    expect(getProfile({ ...birth, day: 21, month: 6 }).zodiac).toBe("เมถุน");
    expect(getProfile({ ...birth, day: 22, month: 6 }).zodiac).toBe("กรกฎ");
    expect(getProfile({ ...birth, day: 23, month: 10 }).zodiac).toBe("ตุล");
    expect(getProfile({ ...birth, day: 24, month: 10 }).zodiac).toBe("พิจิก");
  });

  it("formats the current Thai date as ISO", () => {
    expect(todayInThailand()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("displays the reading date as Thai day, month and Buddhist year", () => {
    expect(formatThaiDate("2026-12-03")).toBe("3 ธันวาคม 2569");
    expect(formatThaiDate("2026-13-03")).toBe("2026-13-03");
  });
});

describe("tarot", () => {
  it("contains 22 unique Major Arcana cards", () => {
    expect(tarotCards).toHaveLength(22);
    expect(new Set(tarotCards.map((card) => card.id)).size).toBe(22);
  });

  it("draws a deterministic deck without repeats", () => {
    const first = drawCards("1995-08-15", "love", "2026-12-02");
    expect(first).toEqual(drawCards("1995-08-15", "love", "2026-12-02"));
    expect(new Set(first.map((card) => card.id)).size).toBe(22);
    expect(first).not.toEqual(drawCards("1995-08-15", "love", "2026-12-03"));
  });
});

describe("reading tone", () => {
  it("builds a personal summary from the actual selected cards", () => {
    const summary = getReadingSummary("love", getProfile(birth), [tarotCards[0], tarotCards[2]], "มิน");
    expect(summary?.title).toContain("การเริ่มใหม่");
    expect(summary?.title).toContain("เสียงข้างใน");
    expect(summary?.opening).toContain("มิน");
    expect(summary?.thread).toContain(tarotCards[0].name);
    expect(summary?.thread).toContain(tarotCards[2].meaning);
    expect(summary?.takeaway).toContain(tarotCards[2].advice);
    expect(getReadingSummary("love", getProfile(birth), [])).toBeNull();
  });
  it("makes a distinct three-card title and relates the cards without claiming certainty", () => {
    const profile = getProfile(birth);
    const first = getReadingSummary("future", profile, [tarotCards[9], tarotCards[18], tarotCards[10]])!;
    const changed = getReadingSummary("future", profile, [tarotCards[9], tarotCards[17], tarotCards[10]])!;
    expect(first.title).toContain("ช่วงทบทวน");
    expect(first.title).toContain("ความไม่แน่ใจ");
    expect(first.title).toContain("จังหวะเปลี่ยน");
    expect(changed.title).not.toBe(first.title);
    expect(first.subtitle).toContain(tarotCards[18].name);
    expect(first.connection).toContain("ไม่ใช่สิ่งที่จะเกิดขึ้นแน่นอน");
  });
  it("uses an optional question only as context, not as a fabricated prediction", () => {
    const cards = [tarotCards[0], tarotCards[6], tarotCards[17]];
    const base = getReadingSummary("love", getProfile(birth), cards, "มิน")!;
    const tailored = getReadingSummary("love", getProfile(birth), cards, "มิน", {
      question: "อยากคุยกับเขาเรื่องความรู้สึก", lens: "action",
    })!;
    expect(tailored.title).toBe(base.title);
    expect(tailored.tailored).toContain("อยากคุยกับเขาเรื่องความรู้สึก");
    expect(tailored.tailored).toContain("ถ้าไม่ตรงก็ไม่ต้องฝืนเชื่อ");
    expect(tailored.takeaway).toContain(cards[2].advice);
    expect(base.tailored).toBe("");
    expect(getReadingSummary("fortune", getProfile(birth), [cards[0]])?.title).toContain("การเริ่มใหม่");
  });
  it("uses distinct, plain-language guidance for each reading type", () => {
    const profile = getProfile(birth);
    const cards = [tarotCards[0], tarotCards[1], tarotCards[2]];
    expect(getReadingSummary("love", profile, cards)?.steps[0].label).toBe("ความรู้สึกตอนนี้");
    expect(getReadingSummary("career", profile, cards.slice(0, 2))?.steps[0].label).toBe("โอกาสเรื่องงาน");
    expect(getReadingSummary("future", profile, cards)?.steps[2].label).toBe("ทางเลือกข้างหน้า");
    expect(getReadingSummary("fortune", profile, cards.slice(0, 1))?.opening).toContain("เลขชีวิต 2");
    expect(getReadingText("career", profile, cards[1], 1)).toContain("ข้อมูลจริง");
    expect(getReadingText("future", profile, cards[2], 2)).toContain("ไม่ได้บอกว่าจะเกิดอะไรแน่");
  });
  it("gives category-specific next steps without generic card-name phrasing", () => {
    const profile = getProfile(birth);
    const justice = tarotCards.find((card) => card.id === "justice")!;
    const love = getReadingSummary("love", profile, [tarotCards[0], tarotCards[1], justice])!;
    expect(love.takeaway).toBe("ฟังทั้งเหตุผลและความรู้สึกก่อนเลือก ถ้ามีเรื่องค้างใจ ลองคุยกันตรง ๆ และฟังอีกฝ่ายด้วย");
    expect(getReadingSummary("career", profile, [tarotCards[0], justice])?.takeaway).toContain("รายได้ เวลา และเงื่อนไขจริง");
    expect(getReadingSummary("fortune", profile, [justice])?.takeaway).toContain("สิ่งสำคัญหนึ่งเรื่อง");
    expect(getReadingSummary("future", profile, [tarotCards[0], tarotCards[1], justice])?.takeaway).toContain("สิ่งที่ควบคุมได้วันนี้");
    expect(love.takeaway).not.toContain("ลองเริ่มจากไพ่");
  });
  it("uses the nickname directly without formal pronouns", () => {
    const profile = getProfile(birth);
    for (const category of categories) {
      for (let index = 0; index < category.count; index++) {
        const text = getReadingText(category.id, profile, tarotCards[index], index, "มิน");
        expect(text).not.toContain("ท่าน");
        expect(text.length).toBeGreaterThan(30);
      }
      expect(getReadingText(category.id, profile, tarotCards[0], 0, "มิน")).toContain("มิน");
    }
    expect(tarotCards.every((card) => !`${card.meaning}${card.advice}`.includes("ท่าน"))).toBe(true);
  });

  it("reads naturally when a nickname was not given", () => {
    const text = getReadingText("love", getProfile(birth), tarotCards[0], 0);
    expect(text).toContain("ความรู้สึกของตัวเอง");
    expect(text).not.toContain("ท่าน");
  });
});
