"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { TarotArtwork } from "./tarot-artwork";
import { ReadingPlay } from "./reading-play";
import { ArcanaSigil, ArrowIcon, BackIcon, CloseIcon, DownIcon, SparkleIcon, TurnIcon } from "./arcana-sigil";
import { useHeroCards } from "@/lib/use-hero-cards";
import {
  findLockedReading, readReadingHistory, readingStorageKey, saveFirstReading, type ReadingHistory,
} from "@/lib/reading-history";
import {
  categories, drawCards, formatThaiDate, getProfile, getReadingSummary, getReadingText, tarotCards, todayInThailand, validateBirth,
  type BirthInfo, type Category, type Profile, type ReadingContext, type TarotCard,
} from "@/lib/reading";

type Step = "home" | "profile" | "categories" | "cards" | "result";
const storageKey = "arcana.birth.v1";
const emptyBirth: BirthInfo = { nickname: "", day: 0, month: 0, year: 0, calendar: "BE" };
const pickCount = 12;
const questionExamples: Record<Category, string> = {
  love: "เช่น ควรคุยเรื่องความรู้สึกกับเขาตรง ๆ ไหม",
  fortune: "เช่น ช่วงนี้ควรให้เวลากับเรื่องไหนในชีวิต",
  career: "เช่น ควรรับงานใหม่หรืออยู่ที่เดิม",
  future: "เช่น ถ้าจะเริ่มสิ่งใหม่ ควรเตรียมตัวอะไร",
};

function Star({ className = "" }: { className?: string }) {
  return <SparkleIcon className={`star-mark ${className}`} outline />;
}

function CompositeArtwork({ cards }: { cards: TarotCard[] }) {
  return <div className="personal-composite" data-count={cards.length} role="img" aria-label={`ภาพไพ่สรุปที่ผสาน ${cards.map((card) => card.name).join(" และ ")}`}>
    {cards.map((card) => <span className="personal-composite-panel" key={card.id}><TarotArtwork card={card} /></span>)}
  </div>;
}

function Brand() {
  return <span className="brand"><ArcanaSigil className="brand-icon" /> ARCANA</span>;
}

function ArcaneCircle({ small = false }: { small?: boolean }) {
  return (
    <div className={`arcane-circle ${small ? "arcane-circle-small" : ""}`} aria-hidden="true">
      <div className="arcane-outer" />
      <div className="arcane-inner" />
      <div className="arcane-diamonds" />
      <div className="arcane-sun"><SparkleIcon /></div>
      <span className="orb orb-top"><Star /></span><span className="orb orb-right"><Star /></span>
      <span className="orb orb-bottom"><Star /></span><span className="orb orb-left"><Star /></span>
    </div>
  );
}

function CelestialArtifact() {
  return (
    <svg className="hero-artifact" viewBox="0 0 340 500" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="artifact-surface" x1="30" y1="0" x2="300" y2="500" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3F2D24" /><stop offset=".42" stopColor="#221914" /><stop offset="1" stopColor="#0F1112" />
        </linearGradient>
        <linearGradient id="artifact-gold" x1="55" y1="55" x2="300" y2="440" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6DEAA" /><stop offset=".45" stopColor="#A87943" /><stop offset=".8" stopColor="#E4B970" /><stop offset="1" stopColor="#66452E" />
        </linearGradient>
        <radialGradient id="artifact-aura"><stop stopColor="#EBC781" stopOpacity=".45" /><stop offset="1" stopColor="#EBC781" stopOpacity="0" /></radialGradient>
        <linearGradient id="artifact-sky" x1="170" y1="122" x2="170" y2="387" gradientUnits="userSpaceOnUse">
          <stop stopColor="#41332E" /><stop offset=".55" stopColor="#282126" /><stop offset="1" stopColor="#17181B" />
        </linearGradient>
        <filter id="artifact-blur"><feGaussianBlur stdDeviation="9" /></filter>
        <clipPath id="artifact-window"><path d="M58 377V240C58 178 108 128 170 128S282 178 282 240V377H58Z" /></clipPath>
      </defs>
      <rect x="14" y="12" width="312" height="476" rx="19" fill="#090908" stroke="#7C5A39" strokeWidth="2" />
      <rect x="19" y="17" width="302" height="466" rx="15" fill="url(#artifact-surface)" stroke="url(#artifact-gold)" strokeOpacity=".65" />
      <path d="M38 84V41H81M259 41H302V84M38 416V459H81M259 459H302V416" stroke="url(#artifact-gold)" strokeWidth="1.6" strokeLinecap="round" />
      <text x="170" y="72" fill="#E9C88D" textAnchor="middle" fontSize="12" letterSpacing="6" fontFamily="Georgia, serif">A R C A N A</text>
      <circle cx="170" cy="249" r="166" fill="url(#artifact-aura)" filter="url(#artifact-blur)" />
      <path d="M58 377V240C58 178 108 128 170 128S282 178 282 240V377H58Z" fill="url(#artifact-sky)" stroke="#B68D5F" strokeWidth="1.5" />
      <g clipPath="url(#artifact-window)">
        <circle cx="168" cy="227" r="75" fill="#C58B50" opacity=".14" filter="url(#artifact-blur)" />
        <circle cx="168" cy="227" r="47" fill="#E2BE80" />
        <circle cx="186" cy="209" r="43" fill="#30252A" />
        <circle cx="128" cy="224" r="2" fill="#F9DEA6" /><circle cx="230" cy="206" r="2" fill="#F9DEA6" />
        <path d="m80 324 38-43 31 32 26-22 42 29 28-25 45 35v55H50v-40Z" fill="#302A29" />
        <path d="m51 359 54-43 28 18 42-43 45 46 28-15 48 44v53H50Z" fill="#15191A" />
        <path d="M169 291v94M137 352c14-18 25-31 32-61 8 31 21 48 38 65M152 331c-18 9-25 15-35 29M188 332c16 8 24 18 32 28" stroke="#AE8A5B" strokeWidth="2" strokeLinecap="round" opacity=".8" />
        <path d="M170 301c-9 18-11 39-12 52M170 302c9 18 11 39 12 52" stroke="#D3A568" strokeWidth="1.4" opacity=".7" />
        <path d="M50 389c50-14 91-7 120-6 51 2 79-17 128-9" stroke="#B68D5F" strokeOpacity=".6" />
      </g>
      <path d="m85 153 4-11 4 11 11 4-11 4-4 11-4-11-11-4 11-4ZM256 169l3-9 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#E2BC7C" />
      <path d="M129 411h82" stroke="#9D7449" strokeOpacity=".8" />
      <path d="m170 400 5 6-5 6-5-6 5-6Z" fill="#D9AE72" />
      <text x="170" y="447" fill="#E9C88D" textAnchor="middle" fontSize="13" letterSpacing="5" fontFamily="Georgia, serif">THE MOON</text>
    </svg>
  );
}

function CompanionArtifact({ kind }: { kind: "sun" | "star" }) {
  const isSun = kind === "sun";
  const skyId = `companion-sky-${kind}`;
  const glowId = `companion-glow-${kind}`;
  const clipId = `companion-window-${kind}`;
  return (
    <svg viewBox="0 0 250 390" fill="none" className="companion-artifact" aria-hidden="true">
      <defs>
        <linearGradient id={skyId} x1="125" y1="60" x2="125" y2="330" gradientUnits="userSpaceOnUse">
          <stop stopColor={isSun ? "#745039" : "#28324A"} />
          <stop offset="1" stopColor={isSun ? "#201612" : "#12141E"} />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop stopColor={isSun ? "#FFE0A0" : "#C2CFED"} stopOpacity=".65" />
          <stop offset="1" stopColor={isSun ? "#C78648" : "#6878AC"} stopOpacity="0" />
        </radialGradient>
        <clipPath id={clipId}><path d="M39 302V173a86 86 0 0 1 172 0v129H39Z" /></clipPath>
      </defs>
      <rect x="6" y="5" width="238" height="380" rx="14" fill={isSun ? "#211713" : "#151521"} stroke={isSun ? "#AD8155" : "#817B88"} strokeWidth="1.6" />
      <rect x="11" y="10" width="228" height="370" rx="10" fill={`url(#${skyId})`} stroke="#C9A56C" strokeOpacity=".45" />
      <path d="M25 56V24h31m138 0h31v32M25 334v32h31m138 0h31v-32" stroke="#D8B37B" strokeWidth="1.2" />
      <text x="125" y="48" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" letterSpacing="5" fill="#E4C58F">A R C A N A</text>
      <path d="M39 302V173a86 86 0 0 1 172 0v129H39Z" fill={isSun ? "#3B2A27" : "#202438"} stroke="#A88866" strokeWidth="1.1" />
      <g clipPath={`url(#${clipId})`}>
        <circle cx="125" cy="194" r="90" fill={`url(#${glowId})`} />
        {isSun ? (
          <>
            <circle cx="125" cy="184" r="35" fill="#F6D398" />
            <circle cx="125" cy="184" r="45" stroke="#D7A46D" strokeOpacity=".65" />
            <path d="M125 122v-17m0 158v-17m62-62h17m-158 0h17m106-44 12-12m-112 112 12-12m88 0 12 12M69 128l12 12" stroke="#F7D59C" strokeWidth="2" strokeLinecap="round" />
            <path d="m25 292 49-45 37 20 26-28 31 26 49-39 27 36v55H25Z" fill="#221F1E" />
            <path d="M24 301c50-32 102-20 135-37 30-15 50-8 85-18v67H24Z" fill="#111716" />
            <path d="M42 287c57 3 99-7 161-27" stroke="#D3A067" strokeOpacity=".5" />
          </>
        ) : (
          <>
            <path d="m125 129 8 26 26 8-26 8-8 26-8-26-26-8 26-8 8-26Z" fill="#E8DBBF" />
            <path d="m77 210 3 10 10 3-10 3-3 10-3-10-10-3 10-3 3-10Zm99-19 3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z" fill="#D2C9BD" />
            <path d="M61 157h3m113-23h3M90 112h2m93 126h2M59 251h2M140 239h2" stroke="#D8C8AE" strokeWidth="3" strokeLinecap="round" />
            <path d="m39 291 37-35 28 25 28-47 33 33 30-27 35 39v37H39Z" fill="#161C29" />
            <path d="M36 313c41-20 79-14 109-30 28-15 57-15 85-1v41H36Z" fill="#0D131D" />
            <path d="M66 267c40-9 75-8 130-35" stroke="#9BAACB" strokeOpacity=".5" />
          </>
        )}
      </g>
      <path d="m46 124 3-9 3 9 9 3-9 3-3 9-3-9-9-3 9-3Zm152 96 2-7 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#D7B886" />
      <text x="125" y="351" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" letterSpacing="4" fill="#E9C88D">{isSun ? "THE SUN" : "THE STAR"}</text>
    </svg>
  );
}

function CategorySigil({ category }: { category: Category }) {
  return (
    <svg className="category-sigil" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <circle cx="60" cy="60" r="51" stroke="currentColor" strokeOpacity=".18" strokeWidth=".8" />
      <circle cx="60" cy="60" r="44" stroke="currentColor" strokeOpacity=".35" strokeWidth=".8" strokeDasharray="1 8" strokeLinecap="round" />
      {category === "love" && (
        <>
          <path d="M60 85C44 73 29 64 29 49c0-9 6-15 14-15 8 0 14 5 17 12 3-7 9-12 17-12 8 0 14 6 14 15 0 15-15 24-31 36Z" stroke="currentColor" strokeWidth="2.7" strokeLinejoin="round" />
          <path d="M60 75C47 65 39 60 39 50c0-4 2-6 6-6M60 75c13-10 21-15 21-25 0-4-2-6-6-6" stroke="currentColor" strokeOpacity=".48" strokeWidth="1" strokeLinecap="round" />
          <path d="m59 20 1-7 1 7 7 1-7 1-1 7-1-7-7-1 7-1Zm-37 64 1-5 1 5 5 1-5 1-1 5-1-5-5-1 5-1Zm75 0 1-5 1 5 5 1-5 1-1 5-1-5-5-1 5-1Z" fill="currentColor" />
        </>
      )}
      {category === "fortune" && (
        <>
          <circle cx="60" cy="60" r="29" stroke="currentColor" strokeWidth="2" />
          <circle cx="60" cy="60" r="16" stroke="currentColor" strokeOpacity=".72" strokeWidth="1.3" />
          <path d="M60 24v72M24 60h72M35 35l50 50m0-50L35 85" stroke="currentColor" strokeOpacity=".62" strokeWidth="1.4" />
          <path d="m60 47 4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" fill="currentColor" />
          <circle cx="60" cy="24" r="3" fill="currentColor" /><circle cx="96" cy="60" r="3" fill="currentColor" />
          <circle cx="60" cy="96" r="3" fill="currentColor" /><circle cx="24" cy="60" r="3" fill="currentColor" />
        </>
      )}
      {category === "career" && (
        <>
          <path d="M60 22 82 55 60 84 38 55 60 22Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="m60 22-9 33 9 29 9-29-9-33ZM38 55h44" stroke="currentColor" strokeOpacity=".65" strokeWidth="1" />
          <path d="M30 91c9-5 19-6 30-6s21 1 30 6M37 98c8-4 16-5 23-5s15 1 23 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="m29 36 2-7 2 7 7 2-7 2-2 7-2-7-7-2 7-2Zm58 4 2-7 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="currentColor" />
        </>
      )}
      {category === "future" && (
        <>
          <path d="m60 21 6 26 25 13-25 6-6 33-6-33-25-6 25-13 6-26Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M60 37v47M37 60h46M42 83c-9-5-14-12-17-20m70-7c-3-13-13-24-25-30" stroke="currentColor" strokeOpacity=".65" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="28" cy="34" r="2.5" fill="currentColor" /><circle cx="92" cy="86" r="2.5" fill="currentColor" />
          <path d="m93 27 1-5 1 5 5 1-5 1-1 5-1-5-5-1 5-1Z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  const [step, setStep] = useState<Step>("home");
  const [birth, setBirth] = useState<BirthInfo>(emptyBirth);
  const [error, setError] = useState("");
  const [category, setCategory] = useState<Category>("love");
  const [chosen, setChosen] = useState<number[]>([]);
  const [date, setDate] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [lockedReadings, setLockedReadings] = useState<ReadingHistory>({});
  const [focusedCard, setFocusedCard] = useState<number | null>(null);
  const [focusLeaving, setFocusLeaving] = useState(false);
  const [cardFace, setCardFace] = useState<"back" | "front">("back");
  const [draftQuestion, setDraftQuestion] = useState("");
  const [draftLens, setDraftLens] = useState<ReadingContext["lens"] | "">("");
  const [readingContext, setReadingContext] = useState<ReadingContext>({});
  const [deckPhase, setDeckPhase] = useState<"shuffle" | "dealing" | "spread">("shuffle");
  const resultTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeFocus = useRef<HTMLButtonElement>(null);
  const { frontCard, switchingCards, showCard } = useHeroCards(step === "home");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLockedReadings(readReadingHistory());
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed: BirthInfo = JSON.parse(raw);
          if (parsed && !validateBirth(parsed)) {
            setBirth(parsed);
            setProfile(getProfile(parsed));
          }
        }
      } catch {
        // Browsers can disable local storage; the reading still works without it.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => () => {
    if (resultTimer.current) clearTimeout(resultTimer.current);
  }, []);

  useEffect(() => {
    if (step !== "cards") return;
    const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shuffleTimer = setTimeout(() => setDeckPhase("dealing"), shouldReduceMotion ? 0 : 1150);
    const spreadTimer = setTimeout(() => setDeckPhase("spread"), shouldReduceMotion ? 0 : 1150 + pickCount * 95 + 650);
    return () => { clearTimeout(shuffleTimer); clearTimeout(spreadTimer); };
  }, [step, category]);

  useEffect(() => {
    if (focusedCard === null) return;
    closeFocus.current?.focus();
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFocusedCard(null);
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [focusedCard]);

  const selectedCategory = categories.find((item) => item.id === category)!;
  const deck = profile && date ? drawCards(profile.birthISO, category, date) : [];
  const lockedReading = profile ? findLockedReading(lockedReadings, profile, birth, category) : null;
  const selectedCards: TarotCard[] = lockedReading && step === "result"
    ? lockedReading.cardIds.map((id) => tarotCards.find((card) => card.id === id)).filter((card): card is TarotCard => !!card)
    : chosen.map((position) => deck[position]).filter(Boolean);
  const summary = profile ? getReadingSummary(category, profile, selectedCards, birth.nickname, readingContext) : null;

  function start() {
    setStep(profile ? "categories" : "profile");
  }

  function submitBirth(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateBirth(birth);
    if (validation) {
      setError(validation);
      return;
    }
    setError("");
    try { localStorage.setItem(storageKey, JSON.stringify(birth)); } catch { /* optional persistence */ }
    setProfile(getProfile(birth));
    setStep("categories");
  }

  function chooseCategory(id: Category) {
    if (resultTimer.current) clearTimeout(resultTimer.current);
    setCategory(id);
    setChosen([]);
    setFocusedCard(null);
    setDraftQuestion("");
    setDraftLens("");
    setReadingContext({});
    if (profile) {
      const latest = { ...lockedReadings, ...readReadingHistory() };
      const first = findLockedReading(latest, profile, birth, id);
      if (first) {
        setLockedReadings(latest);
        setDate(first.date);
        setStep("result");
        return;
      }
    }
    setDeckPhase("shuffle");
    setDate(todayInThailand());
    setStep("cards");
  }

  function selectCard(position: number) {
    if (deckPhase !== "spread" || focusedCard !== null || chosen.includes(position) || chosen.length >= selectedCategory.count) return;
    const next = [...chosen, position];
    setChosen(next);
    setFocusedCard(position);
    setFocusLeaving(false);
    setCardFace("back");
    resultTimer.current = setTimeout(() => { setCardFace("front"); resultTimer.current = null; }, 550);
  }

  function finishFocus() {
    if (resultTimer.current) clearTimeout(resultTimer.current);
    setFocusLeaving(true);
    const finished = chosen.length === selectedCategory.count;
    resultTimer.current = setTimeout(() => {
      setFocusedCard(null);
      setFocusLeaving(false);
      resultTimer.current = null;
      if (finished) {
        if (profile) {
          const saved = saveFirstReading(lockedReadings, profile, birth, category, date, selectedCards);
          setLockedReadings(saved.history);
          setDate(saved.reading.date);
        }
        setStep("result");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 440);
  }

  function dismissFocus() {
    if (resultTimer.current) clearTimeout(resultTimer.current);
    resultTimer.current = null;
    setFocusedCard(null);
  }

  function deleteProfile() {
    if (resultTimer.current) clearTimeout(resultTimer.current);
    try {
      localStorage.removeItem(storageKey);
      localStorage.removeItem(readingStorageKey);
    } catch { /* storage may be disabled */ }
    setBirth(emptyBirth);
    setProfile(null);
    setLockedReadings({});
    setChosen([]);
    setStep("home");
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <button className="brand-button" onClick={() => setStep("home")} aria-label="กลับหน้าแรก"><Brand /></button>
        <nav className="desktop-nav" aria-label="เมนูหลัก">
          <button onClick={() => setStep("home")}>หน้าแรก</button>
          <button onClick={() => setStep("categories") } disabled={!profile}>เลือกคำทำนาย</button>
          <Link href="/privacy">ความเป็นส่วนตัว</Link>
        </nav>
        <button className="header-action" onClick={start}>เปิดไพ่ <ArrowIcon /></button>
      </header>

      {step === "home" ? (
        <main>
          <section className="hero" id="top">
            <div className="hero-grain" aria-hidden="true" />
            <div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-line" /> A MOMENT WITH THE UNIVERSE <SparkleIcon className="eyebrow-star" /></div>
              <p className="hero-kicker">สักครู่หนึ่งสำหรับสิ่งที่อยู่ในใจ</p>
              <h1>บางคำตอบ<br />อาจรออยู่<br /><em>ในไพ่ใบหนึ่ง</em></h1>
              <p className="hero-description">หยุดพักจากวันอันวุ่นวาย เลือกไพ่ที่สะดุดใจ แล้วมองเรื่องราวของตัวเองจากอีกมุมหนึ่ง</p>
              <div className="hero-actions">
                <button className="primary-button" onClick={start}>เริ่มเปิดไพ่ <ArrowIcon /></button>
                <a className="text-link" href="#discover">สำรวจคำทำนาย <DownIcon /></a>
              </div>
            </div>
            <div className={`hero-stage ${switchingCards ? "is-switching" : ""}`}>
              <div className={`hero-visual ${switchingCards ? "is-switching" : ""}`}
                role="group" aria-label="ไพ่ทาโรต์สามใบ เลือกใบที่ต้องการดู">
                <div className="visual-halo" aria-hidden="true" />
                <div className="card-flare" aria-hidden="true" />
                <button type="button" className="hero-card hero-card-sun"
                  data-position={frontCard === 1 ? "center" : frontCard === 0 ? "left" : "right"}
                  aria-label="แสดงไพ่ดวงอาทิตย์" aria-pressed={frontCard === 1}
                  onClick={() => showCard(1)}><CompanionArtifact kind="sun" /></button>
                <button type="button" className="hero-card hero-card-star"
                  data-position={frontCard === 2 ? "center" : frontCard === 1 ? "left" : "right"}
                  aria-label="แสดงไพ่ดวงดาว" aria-pressed={frontCard === 2}
                  onClick={() => showCard(2)}><CompanionArtifact kind="star" /></button>
                <button type="button" className="hero-card hero-card-moon"
                  data-position={frontCard === 0 ? "center" : frontCard === 2 ? "left" : "right"}
                  aria-label="แสดงไพ่ดวงจันทร์" aria-pressed={frontCard === 0}
                  onClick={() => showCard(0)}><CelestialArtifact /></button>
                <div className="magic-dust" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>
                <span className="visual-spark spark-one"><Star /></span><span className="visual-spark spark-two"><SparkleIcon /></span>
                <span className="visual-spark spark-three"><Star /></span>
              </div>
            </div>
            <div className="hero-side-label" aria-hidden="true">SCROLL TO DISCOVER — 01 / 04</div>
          </section>

          <div className="interlude"><Star /><span>ทุกการเดินทาง เริ่มต้นจากคำถามหนึ่งข้อ</span><Star /></div>

          <section className="discover-section" id="discover">
            <div className="section-topline"><span>01 / THE READINGS</span><Star /><span>เลือกเรื่องที่อยากรู้</span></div>
            <div className="section-heading"><div><p className="overline">FOLLOW YOUR CURIOSITY</p><h2>วันนี้อยากถาม<br /><em>เรื่องไหนกับไพ่</em></h2></div><p>เรื่องหัวใจ งาน หรืออะไรที่ยังค้างอยู่ในใจ ลองเลือกสักเรื่องแล้วมาดูว่าไพ่จะเล่าอะไร</p></div>
            <div className="category-grid">
              {categories.map((item) => (
                <button key={item.id} className="category-tile" onClick={() => { if (profile) chooseCategory(item.id); else { setCategory(item.id); setStep("profile"); } }}>
                  <span className="tile-top"><span>{item.number} / 04</span><ArrowIcon /></span>
                  <span className="tile-symbol"><CategorySigil category={item.id} /></span>
                  <span className="tile-copy"><span className="tile-en">{item.english}</span><strong>{item.name}</strong><span className="tile-desc">{item.description}</span></span>
                </button>
              ))}
            </div>
          </section>

          <section className="invitation">
            <div className="invitation-illustration"><ArcaneCircle small /></div>
            <div className="invitation-copy"><p className="overline">A LITTLE RITUAL, JUST FOR YOU</p><h2>มาพักใจ<br /><em>แล้วเปิดไพ่กัน</em></h2><p>แค่ใส่วันเกิด เลือกเรื่องที่อยากรู้ แล้วหยิบไพ่สักใบ ไม่ต้องคาดหวังอะไร แค่ลองฟังอีกมุมหนึ่งของเรื่องราว</p><button className="outline-button" onClick={start}>ลองเปิดไพ่ <ArrowIcon /></button></div>
          </section>
        </main>
      ) : (
        <main className="reading-main">
          <div className="reading-bg-circle" aria-hidden="true"><ArcaneCircle small /></div>
          <div className="reading-container">
            <div className="flow-nav"><button onClick={() => { if (focusedCard !== null) { dismissFocus(); return; } if (resultTimer.current) clearTimeout(resultTimer.current); if (step === "result") setChosen([]); setStep(step === "profile" ? "home" : step === "categories" ? "profile" : "categories"); }}><BackIcon /> ย้อนกลับ</button><span>ARCANA / {step === "profile" ? "01" : step === "categories" ? "02" : step === "cards" ? "03" : "04"} — 04</span></div>

            {step === "profile" && (
              <div className="flow-content">
                <p className="overline">01 / BEGIN YOUR JOURNEY</p>
                <h1>ขอรู้จักกัน<br /><em>อีกนิดนะ</em></h1>
                <p className="flow-intro">บอกวันเกิดไว้หน่อย จะได้เปิดไพ่ที่มีเรื่องเล่าเฉพาะตัว ข้อมูลใช้ในเบราว์เซอร์นี้เท่านั้น</p>
                <form className="birth-form" onSubmit={submitBirth}>
                  <label>ชื่อที่อยากให้เรียก <span className="optional">ไม่บังคับ</span><input type="text" maxLength={30} placeholder="เช่น มิน" value={birth.nickname} onChange={(e) => setBirth({ ...birth, nickname: e.target.value })} /></label>
                  <div className="form-label">วันเดือนปีเกิด <span className="required">*</span></div>
                  <div className="date-fields">
                    <label><span>วัน</span><input type="number" inputMode="numeric" min="1" max="31" placeholder="วว" required value={birth.day || ""} onChange={(e) => setBirth({ ...birth, day: Number(e.target.value) })} /></label>
                    <label><span>เดือน</span><select required value={birth.month || ""} onChange={(e) => setBirth({ ...birth, month: Number(e.target.value) })}><option value="" disabled>เลือกเดือน</option>{["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"].map((month, i) => <option value={i + 1} key={month}>{month}</option>)}</select></label>
                    <label><span>ปี</span><input type="number" inputMode="numeric" min={birth.calendar === "BE" ? 2443 : 1900} placeholder={birth.calendar === "BE" ? "พ.ศ." : "ค.ศ."} required value={birth.year || ""} onChange={(e) => setBirth({ ...birth, year: Number(e.target.value) })} /></label>
                  </div>
                  <div className="calendar-switch" role="group" aria-label="ประเภทปีเกิด"><button type="button" className={birth.calendar === "BE" ? "active" : ""} onClick={() => setBirth({ ...birth, calendar: "BE", year: birth.year ? birth.year + (birth.calendar === "CE" ? 543 : 0) : 0 })}>พ.ศ.</button><button type="button" className={birth.calendar === "CE" ? "active" : ""} onClick={() => setBirth({ ...birth, calendar: "CE", year: birth.year ? birth.year - (birth.calendar === "BE" ? 543 : 0) : 0 })}>ค.ศ.</button></div>
                  {error && <p className="form-error" role="alert">{error}</p>}
                  <button className="primary-button form-submit" type="submit">ไปต่อ <ArrowIcon /></button>
                  <p className="form-privacy"><Star /> ข้อมูลเก็บไว้แค่ในเครื่องนี้ ลบเมื่อไรก็ได้</p>
                </form>
              </div>
            )}

            {step === "categories" && (
              <div className="flow-content flow-wide">
                <p className="overline">02 / CHOOSE YOUR PATH</p>
                <h1>{birth.nickname.trim() ? `${birth.nickname.trim()} อยากรู้` : "วันนี้อยากรู้"}<br /><em>เรื่องไหนกับไพ่</em></h1>
                <p className="flow-intro">เลือกเรื่องที่กำลังวนอยู่ในหัวตอนนี้</p>
                <div className="flow-category-grid">{categories.map((item) => <button key={item.id} className="flow-category" onClick={() => chooseCategory(item.id)}><span className="flow-category-symbol"><CategorySigil category={item.id} /></span><span><small>{item.english}</small><strong>{item.name}</strong><small>{item.description}</small></span><ArrowIcon className="flow-category-arrow" /></button>)}</div>
                <button className="delete-link" onClick={deleteProfile}>ลบข้อมูลของฉันจากเครื่องนี้</button>
              </div>
            )}

            {step === "cards" && (
              <div className="flow-content flow-wide choose-cards">
                <p className="overline">03 / LISTEN TO YOUR INTUITION</p>
                <h1>ลองเลือกไพ่<br /><em>ที่สะดุดใจ</em></h1>
                <p className="flow-intro">หมวด{selectedCategory.name} · เลือก {selectedCategory.count} ใบ <span className="counter">เลือกแล้ว {chosen.length}/{selectedCategory.count}</span></p>
                <div className={`pick-grid ${deckPhase}`} aria-label="ไพ่สำหรับเลือก">
                  <div className="pick-aurora" aria-hidden="true" />
                  {Array.from({ length: pickCount }, (_, index) => {
                    const offset = index - (pickCount - 1) / 2;
                    return (
                      <button key={index} className={`pick-card ${chosen.includes(index) ? "picked" : ""}`}
                        style={{
                          "--fan-desktop": `${offset * 76}px`,
                          "--fan-y": `${offset * offset * 2.1}px`,
                          "--fan-angle": `${offset * 2.4}deg`,
                          "--mobile-angle": `${(index % 4 - 1.5) * 1.6}deg`,
                          "--shuffle-x": `${(index % 2 ? 1 : -1) * (30 + index * 6)}px`,
                          "--shuffle-angle": `${(index % 2 ? 1 : -1) * (8 + index)}deg`,
                          "--card-delay": `${index * 95}ms`,
                          "--shuffle-delay": `${index * -95}ms`,
                          "--depth": index + 1,
                        } as React.CSSProperties}
                        onClick={() => selectCard(index)}
                        disabled={deckPhase !== "spread" || chosen.includes(index) || focusedCard !== null}
                        aria-label={`เลือกไพ่ใบที่ ${index + 1}`}>
                        <span className="pick-card-frame">
                          <span className="pick-corner"><SparkleIcon /></span>
                          <span className="pick-orbit"><ArcanaSigil className="pick-card-center" /></span>
                          <span className="pick-corner"><SparkleIcon /></span>
                        </span>
                        <span className="pick-card-reveal" aria-hidden="true">{deck[index] && <TarotArtwork card={deck[index]} />}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="pick-deck-hint">ไพ่ทั้ง 12 ใบอยู่ตรงนี้ · เลือกใบที่สะดุดใจ</p>
                {deckPhase !== "spread" && <div className="shuffle-status" role="status">{deckPhase === "shuffle" ? "ไพ่กำลังสับ..." : "กำลังแจกไพ่ทีละใบ..."} <button type="button" onClick={() => setDeckPhase("spread")}>ข้าม <ArrowIcon /></button></div>}
                {focusedCard !== null && deck[focusedCard] && typeof document !== "undefined" && createPortal(
                  <div className={`focus-overlay ${focusLeaving ? "is-leaving" : ""}`} role="dialog" aria-modal="true" aria-label={`ไพ่${deck[focusedCard].name}`}>
                    <div className="focus-sparkles" aria-hidden="true"><SparkleIcon /><Star /><SparkleIcon /></div>
                    <div className="focus-layout">
                      <button ref={closeFocus} className="focus-close" onClick={dismissFocus} aria-label="ปิดไพ่"><CloseIcon /></button>
                      <div className="focus-visual">
                        <p className="overline">CARD {chosen.length} / {selectedCategory.count}</p>
                        <button className={`focus-flip ${cardFace === "front" ? "face-up" : ""}`} onClick={() => setCardFace(cardFace === "front" ? "back" : "front")} aria-label={cardFace === "front" ? "พลิกดูหลังไพ่" : "พลิกดูหน้าไพ่"}>
                          <span className="focus-flip-back"><SparkleIcon /><ArcanaSigil className="focus-back-sigil" /><span>ARCANA</span></span>
                          <span className="focus-flip-front"><TarotArtwork card={deck[focusedCard]} /><small>ARCANA · {String(focusedCard + 1).padStart(2, "0")}</small><span>{deck[focusedCard].english}</span></span>
                        </button>
                        <button className="focus-turn" onClick={() => setCardFace(cardFace === "front" ? "back" : "front")}><TurnIcon /> พลิกดูหน้า / หลัง</button>
                      </div>
                      <div className="focus-copy">
                        <p className="overline">YOUR CARD REVEALED</p>
                        <h2>{deck[focusedCard].name}</h2>
                        <p className="focus-english">{deck[focusedCard].english}</p>
                        <p>{deck[focusedCard].meaning}</p>
                        <div className="focus-advice"><span><Star /> ลองเก็บไปคิด</span><p>{deck[focusedCard].advice}</p></div>
                        <button className="primary-button" onClick={finishFocus}>{chosen.length === selectedCategory.count ? "ไปดูคำทำนายของเรา" : "เก็บไพ่ใบนี้ แล้วเลือกต่อ"} <ArrowIcon /></button>
                      </div>
                    </div>
                  </div>, document.body
                )}
                <p className="pick-note">เลือกใบที่สะดุดใจ แล้วมาดูเรื่องที่ไพ่จะเล่ากัน</p>
              </div>
            )}

            {step === "result" && profile && (
              <div className="flow-content flow-wide result-content">
                <p className="overline">04 / YOUR READING</p>
                <h1>ไพ่มีเรื่องเล่า<br /><em>ให้ฟัง</em></h1>
                <p className="flow-intro">{selectedCategory.name}{birth.nickname.trim() ? `ของ${birth.nickname.trim()}` : ""} · {formatThaiDate(date)}</p>
                <div className="profile-chips"><span><SparkleIcon /> วัน{profile.dayName}</span><span><SparkleIcon /> ราศี{profile.zodiac}</span><span><SparkleIcon /> เลขชีวิต {profile.lifePath}</span></div>
                {summary && <>
                  <section className="personal-reading" aria-label="สรุปคำทำนายเฉพาะตัว">
                    <div className="personal-card"><CompositeArtwork cards={selectedCards} /><span className="overline">ARCANA · YOUR STORY</span><span className="personal-card-name">{summary.title}</span><small>{summary.subtitle}</small></div>
                    <div className="personal-copy"><p className="overline">A READING MADE FOR YOU</p><h2>{summary.title}</h2><p className="personal-source-cards"><SparkleIcon /> {summary.subtitle}</p><p>{summary.opening}</p>
                      <div className="personal-steps" aria-label="ความหมายของไพ่แต่ละใบ">{summary.steps.map((item, index) => <div className="personal-step" key={`${item.name}-${index}`}><span>{String(index + 1).padStart(2, "0")} / {item.label}</span><h3>{item.name}</h3><p>{item.meaning}</p></div>)}</div>
                      <div className="personal-connection"><span><Star /> เมื่ออ่านไพ่รวมกัน</span><p>{summary.connection}</p></div>
                      {summary.tailored && <p className="personal-tailored" aria-live="polite">{summary.tailored}</p>}<div className="personal-takeaway"><span><SparkleIcon /> สิ่งที่ลองทำได้</span><p>{summary.takeaway}</p></div></div>
                  </section>
                  <form className="reading-followup" onSubmit={(event) => { event.preventDefault(); setReadingContext({ question: draftQuestion.trim(), lens: draftLens || undefined }); }}>
                    <div><p className="overline">MAKE IT ABOUT YOUR STORY</p><h2>อยากให้ไพ่ช่วยมอง<br /><em>เรื่องไหนเป็นพิเศษ?</em></h2><p>ถ้าคำอ่านยังกว้างไป เล่าเพิ่มได้ตามสบาย ข้อมูลตรงนี้อยู่ในหน้านี้เท่านั้น ไม่ได้ส่งไปที่ไหน และไม่จำเป็นต้องตอบก็ได้</p></div>
                    <label htmlFor="reading-question">เรื่องที่กำลังคิดอยู่ <span>ไม่บังคับ</span></label>
                    <textarea id="reading-question" maxLength={160} rows={3} placeholder={questionExamples[category]} value={draftQuestion} onChange={(event) => setDraftQuestion(event.target.value)} />
                    <fieldset><legend>ตอนนี้อยากได้มุมมองแบบไหน?</legend><div className="reading-lenses">{([
                      ["clarity", "อยากเห็นให้ชัด"],
                      ["action", "อยากรู้ว่าจะเริ่มยังไง"],
                      ["comfort", "อยากพักใจก่อน"],
                    ] as const).map(([value, label]) => <label key={value}><input type="radio" name="reading-lens" value={value} checked={draftLens === value} onChange={() => setDraftLens(value)} /><span>{label}</span></label>)}</div></fieldset>
                    <button type="submit" className="outline-button">ปรับคำอ่านให้ตรงกับเรื่องที่เล่า <ArrowIcon /></button>
                    {readingContext.question || readingContext.lens ? <p className="followup-confirmation" role="status"><Star /> คำอ่านด้านบนปรับตามเรื่องที่เล่าแล้ว เลื่อนขึ้นไปอ่านได้เลย</p> : null}
                  </form>
                </>}
                <div className="result-list">{selectedCards.map((card, index) => <article className="result-card" key={`${card.id}-${index}`}><div className="result-card-art"><TarotArtwork card={card} /><span className="result-card-roman">{String(index + 1).padStart(2, "0")} / {selectedCategory.count}</span><span className="result-card-en">{card.english}</span></div><div className="result-card-copy"><p className="overline">{selectedCategory.count === 1 ? "THE MESSAGE" : category === "future" ? ["อดีต", "ปัจจุบัน", "แนวโน้ม"][index] : category === "love" ? ["ปัจจุบัน", "สิ่งที่ควรใส่ใจ", "แนวโน้ม"][index] : ["โอกาส", "สิ่งที่ควรใส่ใจ"][index]}</p><h2>{card.name}</h2><p>{getReadingText(category, profile, card, index, birth.nickname)}</p></div></article>)}</div>
                <ReadingPlay key={`${profile.birthISO}|${birth.nickname.trim()}|${category}`} category={category} categoryName={selectedCategory.name} />
                <section className="reading-sources" aria-label="ที่มาของคำทำนาย">
                  <p className="overline">HOW THIS READING WAS MADE</p>
                  <h2>คำทำนายนี้<br /><em>มาจากอะไรบ้าง?</em></h2>
                  <div className="source-grid">
                    <div><span>01 / ข้อมูลที่ใช้</span><p>วันเกิดที่กรอกใช้หาวันในสัปดาห์ ราศีแบบตะวันตกและธาตุตามช่วงวันที่ของ Britannica ส่วนเลขชีวิตคำนวณโดยลดเลขวัน เดือน และปีเกิดแยกกันก่อนบวก แล้วลดเลขรวม (คงเลข 11, 22, 33) ชื่อเล่นใช้แยกผลครั้งแรกของแต่ละคน ไม่ได้เปลี่ยนลำดับสำรับก่อนเลือกไพ่</p></div>
                    <div><span>02 / ไพ่ที่เลือก</span><p>เว็บใช้ไพ่ Major Arcana 22 ใบ จัดลำดับก่อนเปิดด้วยวันเกิด หมวด และวันที่ตามเวลาไทย แล้วเก็บไพ่ที่เลือกครั้งแรกไว้ตามชื่อ วันเกิด และหมวด กลับมาอ่านบนเบราว์เซอร์เครื่องเดิมจะได้ผลครั้งแรก ไม่สุ่มใหม่</p></div>
                    <div><span>03 / คำอธิบายและภาพ</span><p>ความหมายไพ่ คำแนะนำ และบทสรุปเป็นข้อความที่ Arcana เขียนไว้ล่วงหน้า โดยนำความหมายของไพ่ที่เลือกจริงมาเรียบเรียงร่วมกับข้อมูลข้างต้น ภาพประกอบไพ่ทั้ง 22 ใบวาดขึ้นสำหรับเว็บนี้ ไม่ได้ดึงข้อมูลจากผู้เชี่ยวชาญหรือสร้างคำตอบสดด้วย AI</p></div>
                  </div>
                  <div className="source-links">
                    <span>อ่านที่มาของแนวคิด <ArrowIcon /></span>
                    <a href="https://www.britannica.com/topic/tarot" target="_blank" rel="noopener noreferrer">Britannica · ประวัติไพ่ Tarot และ Major Arcana <ArrowIcon /></a>
                    <a href="https://www.britannica.com/topic/zodiac" target="_blank" rel="noopener noreferrer">Britannica · ช่วงวันของราศีและธาตุ <ArrowIcon /></a>
                    <a href="https://www.britannica.com/topic/numerology" target="_blank" rel="noopener noreferrer">Britannica · แนวคิด Numerology <ArrowIcon /></a>
                  </div>
                  <p className="source-caveat">ลิงก์เหล่านี้เป็นแหล่งอ่านเรื่องแนวคิด ไม่ใช่แหล่งที่เขียนคำทำนายรายใบของเว็บ ผลครั้งแรกเก็บในเบราว์เซอร์นี้เท่านั้น ถ้าล้างข้อมูลเว็บหรือเปลี่ยนเครื่อง ผลจะไม่ตามไปด้วย และไม่มีหลักฐานว่าไพ่ ราศี หรือเลขชีวิตทำนายอนาคตได้แน่นอน</p>
                </section>
                <div className="result-disclaimer"><Star /><p>คำทำนายนี้เอาไว้อ่านสนุก ๆ และเก็บเป็นแรงบันดาลใจ ทางเลือกในชีวิตยังอยู่ที่เราเสมอ ไม่ใช่คำแนะนำด้านสุขภาพ กฎหมาย หรือการเงิน</p></div>
                <div className="result-actions"><button className="primary-button" onClick={() => setStep("categories")}>ดูหมวดอื่น <ArrowIcon /></button><button className="outline-button" onClick={() => window.print()}>พิมพ์ / บันทึก PDF <ArrowIcon /></button></div>
              </div>
            )}
          </div>
        </main>
      )}

      <footer className="site-footer"><div className="footer-top"><Brand /><p>ไพ่ใบที่ใช่ อาจกำลังรออยู่</p></div><div className="footer-bottom"><span>© ARCANA. MADE FOR THE CURIOUS.</span><span>เพื่อความบันเทิงเท่านั้น</span><Link href="/privacy">ความเป็นส่วนตัว <ArrowIcon /></Link></div></footer>
    </div>
  );
}
