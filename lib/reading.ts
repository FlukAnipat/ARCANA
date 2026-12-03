export type Category = "love" | "fortune" | "career" | "future";

export type BirthInfo = {
  nickname: string;
  day: number;
  month: number;
  year: number;
  calendar: "BE" | "CE";
};

export type Profile = {
  birthISO: string;
  dayName: string;
  dayColor: string;
  zodiac: string;
  element: string;
  lifePath: number;
};

export const categories: {
  id: Category;
  number: string;
  name: string;
  english: string;
  description: string;
  symbol: string;
  count: number;
}[] = [
  { id: "love", number: "01", name: "ดวงความรัก", english: "THE LOVERS", description: "ความสัมพันธ์ หัวใจ และสิ่งที่รออยู่", symbol: "♡", count: 3 },
  { id: "fortune", number: "02", name: "ชะตาชีวิต", english: "THE WHEEL", description: "ตัวตน เส้นทาง และจังหวะของชีวิต", symbol: "✺", count: 1 },
  { id: "career", number: "03", name: "การงานการเงิน", english: "THE MAGICIAN", description: "โอกาส การเติบโต และสิ่งที่ควรระวัง", symbol: "✧", count: 2 },
  { id: "future", number: "04", name: "อนาคต", english: "THE STAR", description: "มองความเป็นไปได้บนเส้นทางข้างหน้า", symbol: "✦", count: 3 },
];

const days = [
  { name: "อาทิตย์", color: "แดง" },
  { name: "จันทร์", color: "เหลือง" },
  { name: "อังคาร", color: "ชมพู" },
  { name: "พุธ", color: "เขียว" },
  { name: "พฤหัสบดี", color: "ส้ม" },
  { name: "ศุกร์", color: "ฟ้า" },
  { name: "เสาร์", color: "ม่วง" },
];

const zodiacSigns = [
  { name: "มังกร", element: "ดิน", end: 119 },
  { name: "กุมภ์", element: "ลม", end: 218 },
  { name: "มีน", element: "น้ำ", end: 320 },
  { name: "เมษ", element: "ไฟ", end: 419 },
  { name: "พฤษภ", element: "ดิน", end: 520 },
  { name: "เมถุน", element: "ลม", end: 621 },
  { name: "กรกฎ", element: "น้ำ", end: 722 },
  { name: "สิงห์", element: "ไฟ", end: 822 },
  { name: "กันย์", element: "ดิน", end: 922 },
  { name: "ตุล", element: "ลม", end: 1023 },
  { name: "พิจิก", element: "น้ำ", end: 1121 },
  { name: "ธนู", element: "ไฟ", end: 1221 },
  { name: "มังกร", element: "ดิน", end: 1231 },
];

function reduceNumber(value: number): number {
  while (value > 9 && ![11, 22, 33].includes(value)) {
    value = String(value).split("").reduce((sum, digit) => sum + Number(digit), 0);
  }
  return value;
}

export function validateBirth(info: BirthInfo): string | null {
  const year = info.calendar === "BE" ? info.year - 543 : info.year;
  if (!Number.isInteger(year) || year < 1900 || year > new Date().getUTCFullYear()) {
    return "กรุณาระบุปีเกิดที่ถูกต้อง";
  }
  if (!Number.isInteger(info.month) || info.month < 1 || info.month > 12 ||
      !Number.isInteger(info.day) || info.day < 1 || info.day > 31) {
    return "กรุณาระบุวันและเดือนเกิดที่ถูกต้อง";
  }
  const date = new Date(Date.UTC(year, info.month - 1, info.day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== info.month - 1 ||
      date.getUTCDate() !== info.day || date.getTime() > Date.now()) {
    return "วันเกิดนี้ไม่มีอยู่จริง หรือเป็นวันในอนาคต";
  }
  return null;
}

export function getProfile(info: BirthInfo): Profile {
  const year = info.calendar === "BE" ? info.year - 543 : info.year;
  const date = new Date(Date.UTC(year, info.month - 1, info.day));
  const zodiac = zodiacSigns.find((sign) => info.month * 100 + info.day <= sign.end)!;
  return {
    birthISO: `${year}-${String(info.month).padStart(2, "0")}-${String(info.day).padStart(2, "0")}`,
    dayName: days[date.getUTCDay()].name,
    dayColor: days[date.getUTCDay()].color,
    zodiac: zodiac.name,
    element: zodiac.element,
    lifePath: reduceNumber(
      reduceNumber(info.day) + reduceNumber(info.month) + reduceNumber(year),
    ),
  };
}

export type TarotCard = { id: string; name: string; english: string; symbol: string; meaning: string; advice: string };

export const tarotCards: TarotCard[] = [
  { id: "fool", name: "ผู้เริ่มต้น", english: "THE FOOL", symbol: "✧", meaning: "เหมือนมีประตูบานใหม่เปิดอยู่ ลองก้าวไปดูอะไรที่ยังไม่เคยลอง", advice: "เปิดใจให้สิ่งใหม่ แล้วก็อย่าลืมฟังใจตัวเองด้วย" },
  { id: "magician", name: "นักมายากล", english: "THE MAGICIAN", symbol: "✦", meaning: "สิ่งที่มีอยู่ในมืออาจพอให้เริ่มทำเรื่องที่คิดไว้แล้ว", advice: "เริ่มจากสิ่งเล็ก ๆ ที่ทำได้วันนี้ก็พอ" },
  { id: "priestess", name: "นักบวชหญิง", english: "THE HIGH PRIESTESS", symbol: "☾", meaning: "บางคำตอบอาจอยู่ในความรู้สึกที่ยังไม่ได้หยุดฟังดี ๆ", advice: "ลองอยู่เงียบ ๆ กับตัวเองสักพัก แล้วค่อยตัดสินใจ" },
  { id: "empress", name: "จักรพรรดินี", english: "THE EMPRESS", symbol: "❀", meaning: "ช่วงนี้เหมาะกับการค่อย ๆ ดูแลสิ่งที่สำคัญกับใจ", advice: "ดูแลคนที่รักได้ แต่อย่าลืมดูแลตัวเองด้วยนะ" },
  { id: "emperor", name: "จักรพรรดิ", english: "THE EMPEROR", symbol: "♜", meaning: "ถ้าทุกอย่างดูวุ่นวาย ลองจัดลำดับสิ่งสำคัญทีละอย่าง", advice: "ตั้งขอบเขตให้ชัด แล้วเลือกสิ่งที่ตัวเองให้คุณค่า" },
  { id: "hierophant", name: "ผู้ชี้ทาง", english: "THE HIEROPHANT", symbol: "✥", meaning: "ลองฟังคนที่เคยผ่านเรื่องคล้าย ๆ กัน อาจได้มุมใหม่ที่ไม่เคยนึกถึง", advice: "รับฟังไว้ แล้วเลือกทางที่เข้ากับตัวเอง" },
  { id: "lovers", name: "คนรัก", english: "THE LOVERS", symbol: "♡", meaning: "เรื่องหัวใจอาจกำลังชวนให้เลือกในสิ่งที่ตรงกับความรู้สึกจริง ๆ", advice: "คุยกันตรง ๆ ได้ ไม่ต้องรีบหาคำตอบ" },
  { id: "chariot", name: "รถศึก", english: "THE CHARIOT", symbol: "➶", meaning: "ความตั้งใจที่มีอยู่กำลังพาเรื่องต่าง ๆ เดินหน้า", advice: "ไปต่อได้เลย แต่อย่ากดดันตัวเองมากเกินไป" },
  { id: "strength", name: "พลังใจ", english: "STRENGTH", symbol: "∞", meaning: "บางทีความใจเย็นและอ่อนโยนก็เป็นพลังที่ใช่ที่สุดตอนนี้", advice: "อดทนได้ แต่อย่าลืมใจดีกับตัวเอง" },
  { id: "hermit", name: "ผู้สันโดษ", english: "THE HERMIT", symbol: "✶", meaning: "การถอยมามองสักก้าวอาจทำให้เห็นสิ่งที่เคยมองข้าม", advice: "ขอเวลาคิดกับตัวเองได้ ไม่ต้องรู้สึกผิด" },
  { id: "wheel", name: "วงล้อแห่งโชค", english: "WHEEL OF FORTUNE", symbol: "✺", meaning: "จังหวะชีวิตกำลังขยับ เรื่องที่เคยนิ่งอาจเริ่มเปลี่ยน", advice: "ค่อย ๆ ปรับตัวกับเรื่องที่ควบคุมไม่ได้" },
  { id: "justice", name: "ความยุติธรรม", english: "JUSTICE", symbol: "⚖", meaning: "ถ้าได้มองเรื่องนี้ให้ครบทุกด้าน คำตอบอาจชัดขึ้น", advice: "ฟังทั้งเหตุผลและความรู้สึกก่อนเลือก" },
  { id: "hanged", name: "ผู้หยุดรอ", english: "THE HANGED MAN", symbol: "◇", meaning: "ลองมองจากอีกมุม เรื่องเดิมอาจมีความหมายไม่เหมือนเดิม", advice: "บางคำตอบไม่ต้องรีบก็ได้" },
  { id: "death", name: "การเปลี่ยนผ่าน", english: "TRANSFORMATION", symbol: "☼", meaning: "บางอย่างกำลังจบลง เพื่อให้มีที่ว่างสำหรับบทใหม่", advice: "ค่อย ๆ ปล่อยเรื่องที่ไม่ช่วยให้เติบโต" },
  { id: "temperance", name: "ความสมดุล", english: "TEMPERANCE", symbol: "≋", meaning: "ลองค่อย ๆ ปรับจังหวะ แทนที่จะเร่งให้ทุกอย่างลงตัวทันที", advice: "หาจุดกลางที่ตัวเองสบายใจ" },
  { id: "devil", name: "เงาผูกพัน", english: "THE DEVIL", symbol: "♢", meaning: "อาจมีความเคยชินบางอย่างที่ถึงเวลาลองมองใหม่", advice: "สังเกตสิ่งที่รั้งไว้ได้ โดยไม่ต้องโทษตัวเอง" },
  { id: "tower", name: "หอคอย", english: "THE TOWER", symbol: "♧", meaning: "บางความเปลี่ยนแปลงอาจทำให้ต้องกลับมาดูว่าอะไรสำคัญจริง", advice: "เลือกเก็บสิ่งที่ยังมีความหมายไว้ก็พอ" },
  { id: "star", name: "ดวงดาว", english: "THE STAR", symbol: "✧", meaning: "ยังมีความหวังเล็ก ๆ อยู่ตรงนี้ แม้ตอนนี้คำตอบจะยังไม่ชัด", advice: "ให้ตัวเองได้หวังอีกสักนิด" },
  { id: "moon", name: "ดวงจันทร์", english: "THE MOON", symbol: "☽", meaning: "บางความรู้สึกอาจยังต้องใช้เวลาทำความเข้าใจ", advice: "วันที่ใจยังไม่นิ่ง ไม่ต้องรีบสรุปอะไร" },
  { id: "sun", name: "ดวงอาทิตย์", english: "THE SUN", symbol: "☼", meaning: "เรื่องที่รออยู่อาจเริ่มชัดขึ้น และพลังใจค่อย ๆ กลับมา", advice: "ถ้ามีเรื่องดี ๆ เล็กน้อย ลองแบ่งปันกับคนใกล้ตัว" },
  { id: "judgement", name: "การตื่นรู้", english: "JUDGEMENT", symbol: "✳", meaning: "เรื่องเก่า ๆ อาจช่วยให้เห็นชัดขึ้นว่าอยากเดินไปทางไหน", advice: "ที่ผ่านมาไม่ต้องสมบูรณ์แบบก็ได้" },
  { id: "world", name: "โลก", english: "THE WORLD", symbol: "◎", meaning: "สิ่งที่พยายามมาอาจกำลังเข้าใกล้อีกหนึ่งหมุดหมาย", advice: "อย่าลืมมองย้อนกลับไปว่าเดินมาไกลแค่ไหนแล้ว" },
];

function hash(text: string): number {
  let value = 2166136261;
  for (const char of text) {
    value = Math.imul(value ^ char.charCodeAt(0), 16777619);
  }
  return value >>> 0;
}

export function todayInThailand(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const value = (part: string) => parts.find((item) => item.type === part)!.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function formatThaiDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return isoDate;
  return new Intl.DateTimeFormat("th-TH-u-ca-buddhist", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  }).format(date);
}

/** The same birth date, category and Thai calendar day always produce the same ordered deck. */
export function drawCards(birthISO: string, category: Category, date: string): TarotCard[] {
  const deck = [...tarotCards];
  let state = hash(`${birthISO}|${category}|${date}`);
  for (let i = deck.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function getReadingText(category: Category, profile: Profile, card: TarotCard, index: number, nickname = ""): string {
  const name = nickname.trim();
  const intros: Record<Category, string[]> = {
    love: [
      "ลองดูว่าความรู้สึกของตัวเองในความสัมพันธ์ตอนนี้เป็นอย่างไร",
      "มีเรื่องไหนที่ยังไม่ได้คุยกันตรง ๆ หรือยังไม่เข้าใจกัน",
      "ถ้าจะก้าวต่อ อยากให้ความสัมพันธ์เป็นแบบไหน",
    ],
    fortune: [
      "ลองดูว่าตอนนี้กำลังให้ความสำคัญกับอะไรในชีวิต",
    ],
    career: [
      "สำหรับงาน ลองดูว่าโอกาสหรือจุดแข็งที่มีอยู่คืออะไร",
      "ก่อนตัดสินใจเรื่องงานหรือเงิน ลองดูข้อจำกัดและข้อมูลจริงให้ครบ",
    ],
    future: [
      "ลองดูว่าเรื่องที่ผ่านมาให้อะไรกับเรา",
      "ตอนนี้มีอะไรที่เลือกหรือเปลี่ยนได้บ้าง",
      "สำหรับทางข้างหน้า ไพ่ชวนมองทางเลือก ไม่ได้บอกว่าจะเกิดอะไรแน่",
    ],
  };
  return `${name && index === 0 ? `${name} ` : ""}${intros[category][index]} ${card.meaning} ลองทำ: ${card.advice}${category === "career" && index === 1 ? " ถ้าเกี่ยวกับเงิน ให้ดูตัวเลขจริงด้วย" : ""}`;
}

export type ReadingContext = { question?: string; lens?: "clarity" | "action" | "comfort" };

const cardMotifs: Record<string, string> = {
  fool: "การเริ่มใหม่", magician: "พลังลงมือ", priestess: "เสียงข้างใน",
  empress: "การดูแล", emperor: "ความชัดเจน", hierophant: "คำแนะนำ",
  lovers: "หัวใจ", chariot: "ความมุ่งมั่น", strength: "ความใจเย็น",
  hermit: "ช่วงทบทวน", wheel: "จังหวะเปลี่ยน", justice: "ความเป็นธรรม",
  hanged: "มุมมองใหม่", death: "การปล่อยวาง", temperance: "สมดุล",
  devil: "สิ่งที่ผูกไว้", tower: "การตั้งหลัก", star: "ความหวัง",
  moon: "ความไม่แน่ใจ", sun: "ความสว่าง", judgement: "การตื่นรู้",
  world: "บทที่สมบูรณ์",
};

export function getReadingSummary(
  category: Category, profile: Profile, cards: TarotCard[], nickname = "", context: ReadingContext = {},
) {
  if (!cards.length) return null;
  const name = nickname.trim();
  const motifs = cards.map((card) => cardMotifs[card.id] ?? card.name);
  const title = motifs.length === 1 ? `บทของ${motifs[0]}`
    : motifs.length === 2 ? `จาก${motifs[0]}สู่${motifs[1]}`
    : `จาก${motifs[0]}ผ่าน${motifs[1]}สู่${motifs[2]}`;
  const positions = cards.length === 3
    ? category === "love" ? ["ความรู้สึกตอนนี้", "เรื่องที่ยังค้างในใจ", "ทางที่เลือกคุยกันได้"]
      : ["เรื่องที่ผ่าน", "สิ่งที่ทำได้ตอนนี้", "ทางเลือกข้างหน้า"]
    : cards.length === 2 ? ["โอกาสเรื่องงาน", "สิ่งที่ต้องดูให้รอบคอบ"] : ["สิ่งที่อยากทบทวน"];
  const openings: Record<Category, string> = {
    love: "เรื่องความรัก: มาดูว่ารู้สึกอย่างไร มีอะไรค้างในใจ และอยากคุยกันเรื่องไหน",
    fortune: `เรื่องชีวิต: คนเกิดวัน${profile.dayName} ราศี${profile.zodiac} มีเลขชีวิต ${profile.lifePath} ไพ่ใบนี้ชวนให้ทบทวนสิ่งที่สำคัญกับตัวเองตอนนี้`,
    career: "เรื่องงานและเงิน: ดูทั้งโอกาสและจุดที่ควรตรวจสอบก่อนตัดสินใจ",
    future: "เรื่องอนาคต: ลองมองสิ่งที่ผ่านมา สิ่งที่ทำได้ตอนนี้ และทางที่ยังเลือกได้",
  };
  const question = context.question?.trim().slice(0, 160);
  const lens: Record<NonNullable<ReadingContext["lens"]>, string> = {
    clarity: "ถ้าอยากเห็นให้ชัด ลองจดสิ่งที่รู้จริงกับสิ่งที่ยังไม่รู้แยกกัน",
    action: "ถ้าอยากเริ่มลงมือ เลือกเรื่องเล็ก ๆ ที่ทำได้วันนี้ก่อน",
    comfort: "ถ้าวันนี้เหนื่อย พักก่อนแล้วค่อยตัดสินใจก็ได้",
  };
  const lastAdvice = cards.at(-1)!.advice;
  const adviceByCategory: Record<Category, string> = {
    love: `${lastAdvice} ถ้ามีเรื่องค้างใจ ลองคุยกันตรง ๆ และฟังอีกฝ่ายด้วย`,
    fortune: `${lastAdvice} แล้วลองเลือกสิ่งสำคัญหนึ่งเรื่องที่จะให้เวลากับมันมากขึ้น`,
    career: `${lastAdvice} ก่อนเลือกเรื่องงานหรือเงิน ลองเช็กรายได้ เวลา และเงื่อนไขจริง`,
    future: `${lastAdvice} ถ้ากังวลเรื่องข้างหน้า ลองทำสิ่งที่ควบคุมได้วันนี้ก่อน`,
  };
  const connections: Record<Category, string> = {
    love: `ไพ่เริ่มจาก${motifs[0]}แล้วไปถึง${motifs.at(-1)} ลองถามตัวเองว่าต้องการอะไรจากความสัมพันธ์นี้ ถ้าพร้อมคุย ลองเล่าความรู้สึกของตัวเองโดยไม่เดาแทนอีกฝ่าย`,
    fortune: `ใจความของไพ่คือ${motifs[0]} ลองดูว่าสิ่งนี้ตรงกับชีวิตตอนนี้ตรงไหน ถ้าไม่ตรงก็ไม่ต้องฝืน`,
    career: `จาก${motifs[0]}ไปถึง${motifs.at(-1)} ลองเลือกโอกาสที่ทำได้จริง แล้วตรวจเวลา เงิน และเงื่อนไขก่อนตัดสินใจ`,
    future: `จาก${motifs[0]}${cards.length === 3 ? ` ผ่าน${motifs[1]}` : ""} ไปถึง${motifs.at(-1)} นี่เป็นทางหนึ่งให้คิดต่อ ไม่ใช่สิ่งที่จะเกิดขึ้นแน่นอน`,
  };
  const steps = cards.map((card, index) => ({
    label: positions[index], name: card.name, meaning: card.meaning,
  }));
  return {
    title,
    subtitle: cards.map((card) => card.name).join(" · "),
    opening: `${name ? `${name} ` : ""}${openings[category]}`,
    steps,
    thread: steps.map((step) => `${step.label} — ไพ่ “${step.name}”: ${step.meaning}`).join(" "),
    connection: connections[category],
    tailored: question
      ? `เรื่องที่ถาม: “${question}” ลองเทียบคำอ่านกับเหตุการณ์จริง ถ้าไม่ตรงก็ไม่ต้องฝืนเชื่อ`
      : "",
    takeaway: `${context.lens ? `${lens[context.lens]} ` : ""}${adviceByCategory[category]}`,
  };
}
