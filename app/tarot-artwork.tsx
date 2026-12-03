import { useId } from "react";
import type { TarotCard } from "@/lib/reading";

const palettes: Record<string, [string, string, string]> = {
  fool: ["#697688", "#dda36b", "#283c38"], magician: ["#36496b", "#d8a45d", "#323544"],
  priestess: ["#1c3150", "#8b9db4", "#16293d"], empress: ["#547067", "#e0ae7a", "#40543e"],
  emperor: ["#563e42", "#c88764", "#382c33"], hierophant: ["#33495d", "#cfae88", "#313844"],
  lovers: ["#5a6577", "#e0a892", "#475c53"], chariot: ["#394c66", "#e0b47a", "#27364f"],
  strength: ["#73817a", "#e3bb80", "#645a4b"], hermit: ["#263d53", "#8195a1", "#222d3a"],
  wheel: ["#273951", "#b4a181", "#273e4a"], justice: ["#354965", "#c2a478", "#3a4654"],
  hanged: ["#42586b", "#b3a583", "#334b4b"], death: ["#293344", "#b5977a", "#352d35"],
  temperance: ["#60767b", "#d9b78b", "#426577"], devil: ["#4a3445", "#a66053", "#29232f"],
  tower: ["#242d49", "#ad6b65", "#282e43"], star: ["#314b72", "#8bacc5", "#36485c"],
  moon: ["#293951", "#a8afbf", "#283d47"], sun: ["#827051", "#f3c878", "#75604a"],
  judgement: ["#5b6376", "#e8c19c", "#444860"], world: ["#354c60", "#c3b081", "#395d50"],
};

function Burst({ x, y, size = 18 }: { x: number; y: number; size?: number }) {
  return <path d={`M${x} ${y - size} Q${x + size * .19} ${y - size * .19} ${x + size} ${y} Q${x + size * .19} ${y + size * .19} ${x} ${y + size} Q${x - size * .19} ${y + size * .19} ${x - size} ${y} Q${x - size * .19} ${y - size * .19} ${x} ${y - size}Z`} fill="#fff1c9" />;
}

function Person({ x = 120, y = 218, scale = 1, color = "#453847", hair = "#262632", flip = false }: {
  x?: number; y?: number; scale?: number; color?: string; hair?: string; flip?: boolean;
}) {
  return <g transform={`translate(${x} ${y}) scale(${scale}) ${flip ? "rotate(180)" : ""}`}>
    <ellipse cy="79" rx="34" ry="9" fill="#171e2b" opacity=".32" />
    <path d="M-19 27 Q-26 47 -34 78 Q0 93 35 78 Q25 44 17 27Z" fill={color} />
    <path d="M-12 69 0 49 12 69 18 83H-18Z" fill="#f3c38d" opacity=".2" />
    <path d="M-20 33 Q-35 41 -38 59L-35 66-28 62-18 49M19 33Q32 41 38 61L33 66 27 62 16 49" fill={color} />
    <ellipse cy="10" rx="15" ry="20" fill="#b89178" />
    <path d="M-17 13Q-21-15 0-17Q20-17 17 13Q7 3 4-8Q-5 7-17 13Z" fill={hair} />
    <path d="M-12 22 Q0 34 12 22" fill="none" stroke="#ecc298" strokeOpacity=".48" strokeWidth="2" />
  </g>;
}

function Scene({ card, glow }: { card: TarotCard; glow: string }) {
  switch (card.id) {
    case "fool": return <><path d="M0 274 66 262 121 248 176 306 240 301V360H0Z" fill="#27393a" /><Person x={109} y={180} scale={.86} color="#d3a86c" /><path d="m134 174 26 12-10 4-17-10" fill="#744e35" /><ellipse cx="158" cy="267" rx="15" ry="9" fill="#e8ddd1" /><circle cx="168" cy="259" r="7" fill="#e8ddd1" /><path d="m148 262-13-10" stroke="#e8ddd1" strokeWidth="5" /></>;
    case "magician": return <><path d="M22 221Q120 181 218 221V257H22Z" fill="#59403b" /><rect x="46" y="210" width="148" height="19" rx="3" fill="#bc8758" /><Person x={121} y={125} scale={.95} color="#7c3140" /><path d="M166 154 193 62" stroke="#efd2a0" strokeWidth="6" /><Burst x={196} y={58} size={17} /><circle cx="78" cy="200" r="13" fill="#e9bc76" /><path d="m115 195 12-19 12 19" fill="#dbc09c" /></>;
    case "priestess": return <><rect x="28" y="78" width="30" height="244" rx="4" fill="#171f35" /><rect x="181" y="78" width="30" height="244" rx="4" fill="#e0d1b1" /><path d="M0 95Q120 7 240 95V67Q120-12 0 67Z" fill="#b89a75" /><circle cx="120" cy="105" r="33" fill="#e6d9b8" opacity=".78" /><circle cx="135" cy="98" r="30" fill="#32435b" /><Person x={120} y={200} scale={1.45} color="#aab9c0" hair="#253243" /><path d="M84 272Q120 253 156 272" stroke="#ecdab5" strokeWidth="5" /></>;
    case "empress": return <><path d="M0 275Q50 237 100 277T240 270V360H0Z" fill="#3b5944" /><Person x={120} y={193} scale={1.3} color="#ae6d57" hair="#493b35" /><path d="m103 174 3-20 14 12 14-12 3 20Z" fill="#eed198" />{[22,57,180,209].map((x) => <g key={x}><path d={`M${x} 350V${232+x%23}`} stroke="#8faf72" strokeWidth="6" /><circle cx={x} cy={235+x%23} r="11" fill="#dcac88" /><circle cx={x} cy={235+x%23} r="5" fill="#f4d6a5" /></g>)}</>;
    case "emperor": return <><path d="M0 255 58 185 96 218 171 134 240 253V360H0Z" fill="#5e4344" /><path d="M36 307V171h31v137m106 0V171h31v137" stroke="#ad8370" strokeWidth="17" /><Person x={120} y={190} scale={1.24} color="#8c3540" hair="#3c3032" /><path d="m101 172 6-21 13 12 13-12 6 21Z" fill="#e3bc80" /></>;
    case "hierophant": return <><path d="M23 311V117Q120 27 217 117V311" fill="#a78666" /><path d="M41 310V129Q120 53 199 129V310" fill="#303947" /><Person x={120} y={197} scale={1.2} color="#bda887" hair="#e3d1b4" /><path d="M120 186V104m-15 24h30" stroke="#e9d4a4" strokeWidth="7" /><rect x="50" y="264" width="140" height="19" fill="#ae825d" /></>;
    case "lovers": return <><path d="M19 346Q65 265 117 342T240 338V360H0Z" fill="#536a54" /><Person x={83} y={217} scale={.87} color="#dfbc98" /><Person x={157} y={217} scale={.87} color="#b78083" /><path d="M72 165Q120 102 168 165Q120 200 72 165Z" fill="#f1d7ad" opacity=".65" /><Burst x={120} y={136} size={26} /><path d="M32 265Q23 113 60 92m147 175q11-152-22-173" stroke="#4a5b49" strokeWidth="15" /></>;
    case "chariot": return <><rect x="63" y="130" width="114" height="139" rx="46" fill="#816548" /><rect x="77" y="156" width="86" height="114" fill="#374353" /><Person x={120} y={174} scale={.92} color="#c0a373" hair="#45414b" /><path d="M69 257h102l-15 45H82Z" fill="#bd9765" /><circle cx="74" cy="298" r="21" fill="#3b3b44" /><circle cx="167" cy="298" r="21" fill="#3b3b44" /><Burst x={120} y={95} size={23} /></>;
    case "strength": return <><path d="M0 293Q120 236 240 292V360H0Z" fill="#6e7354" /><ellipse cx="156" cy="253" rx="42" ry="31" fill="#86634b" /><circle cx="181" cy="229" r="25" fill="#c79a67" /><circle cx="187" cy="229" r="13" fill="#e2b37d" /><Person x={95} y={187} scale={1.03} color="#d6b190" /><path d="M107 221Q146 214 175 238" fill="none" stroke="#dfb59a" strokeWidth="8" /><path d="M96 135Q120 110 145 135Q120 160 96 135Z" fill="#f8e6b4" /></>;
    case "hermit": return <><path d="M0 272 51 221 87 253 171 141 240 259V360H0Z" fill="#b2afb2" /><path d="M0 307 84 253 136 288 209 197 240 249V360H0Z" fill="#555e68" /><Person x={115} y={206} scale={1.24} color="#374250" hair="#d2c6ac" /><path d="M141 194 166 154" stroke="#6c6258" strokeWidth="4" /><rect x="157" y="160" width="23" height="34" rx="4" fill="#e9b970" /><circle cx="168" cy="173" r="39" fill={glow} opacity=".7" /></>;
    case "wheel": return <><circle cx="120" cy="172" r="92" fill="#ad8964" /><circle cx="120" cy="172" r="79" fill="#293e4c" /><circle cx="120" cy="172" r="62" fill="#bd9a6c" /><circle cx="120" cy="172" r="48" fill="#41546a" /><circle cx="120" cy="172" r="23" fill="#e6c591" />{[0,45,90,135,180,225,270,315].map((angle) => <path key={angle} d="M115 87h10v62h-10Z" fill="#e4bc83" transform={`rotate(${angle} 120 172)`} />)}<path d="M0 300Q120 262 240 300V360H0Z" fill="#334c53" /></>;
    case "justice": return <><path d="M31 310V80h28v230m122 0V80h28v230" stroke="#ab8f76" strokeWidth="16" /><Person x={120} y={194} scale={1.23} color="#785757" /><path d="M70 137h100m-50-33v90M82 143l-18 48h38Zm78 0-18 48h38Z" fill="#d8b982" stroke="#e9d2a1" strokeWidth="4" /><path d="M176 192v99" stroke="#d1bd9b" strokeWidth="5" /></>;
    case "hanged": return <><path d="M14 94h211M48 96v223m144-223v223" stroke="#655a51" strokeWidth="24" /><path d="M120 86v59" stroke="#b7a37c" strokeWidth="5" /><Person x={120} y={240} scale={1.07} flip color="#889090" /><circle cx="120" cy="238" r="50" fill={glow} opacity=".45" /></>;
    case "death": return <><circle cx="173" cy="144" r="52" fill="#e1bd92" /><path d="M0 278Q120 231 240 280V360H0Z" fill="#474549" /><ellipse cx="129" cy="259" rx="66" ry="33" fill="#cac1b1" /><path d="M65 250Q57 224 81 217l33 5 25 27" fill="#c6b7a6" /><Person x={139} y={159} scale={.85} color="#353742" hair="#37323a" /><path d="M174 149V276m-1-126 43 12-43 14" fill="#e7d7c3" stroke="#66534c" strokeWidth="5" /></>;
    case "temperance": return <><path d="M0 304Q90 265 120 303T240 291V360H0Z" fill="#497281" /><path d="M64 177Q8 105 50 119Q82 119 111 180m19 0q31-61 61-61 42-14-14 58" fill="#d3c8b9" opacity=".85" /><Person x={120} y={183} scale={1.16} color="#d1b995" /><path d="M76 238q44-33 87 10" fill="none" stroke="#e3d5bd" strokeWidth="7" /><path d="m83 243-10-18 24-6 9 21m55 8-10-19 24-7 11 19" fill="#c8a377" /><path d="M93 244q30 24 63-1" fill="none" stroke="#8dd2d4" strokeWidth="8" /></>;
    case "devil": return <><path d="M0 275 31 121l33 75 56-142 57 151 29-83 34 153V360H0Z" fill="#392b38" /><circle cx="120" cy="159" r="58" fill="#8b5550" opacity=".35" /><Person x={120} y={181} scale={1.25} color="#493443" hair="#3a2e3b" /><path d="M103 177Q80 119 92 103l24 23m21 51q23-58 11-74l-24 23" fill="#4c3946" /><circle cx="109" cy="195" r="4" fill="#ffc287" /><circle cx="131" cy="195" r="4" fill="#ffc287" /></>;
    case "tower": return <><path d="M63 312 77 99h86l14 213Z" fill="#716578" /><path d="M78 99 89 76h63l11 23Z" fill="#ccb5a0" /><path d="m165 39-49 94 27-8-26 79 83-111-33 11 28-65Z" fill="#fff0b3" /><path d="M0 294 72 244 133 278 208 222 240 285V360H0Z" fill="#34394a" /><path d="M88 140h23v32H88Zm43 54h23v32h-23Z" fill="#312b40" /></>;
    case "star": return <><path d="M0 293Q105 263 240 282V360H0Z" fill="#4d707e" /><path d="M0 323Q120 278 240 322V360H0Z" fill="#9bb7bd" /><Person x={126} y={208} scale={.97} color="#c5afb4" /><Burst x={120} y={85} size={43} /><Burst x={43} y={135} size={10} /><Burst x={198} y={154} size={12} /><path d="M112 260Q80 283 23 289m123-29q19 12 72 7" fill="none" stroke="#d2d5c0" strokeWidth="6" /></>;
    case "moon": return <><circle cx="120" cy="103" r="48" fill="#e2d9c8" /><circle cx="137" cy="91" r="43" fill="#69778a" /><rect x="25" y="179" width="40" height="142" fill="#4b5260" /><rect x="175" y="179" width="40" height="142" fill="#4b5260" /><path d="M0 299Q53 268 99 306T240 292V360H0Z" fill="#3c5554" /><path d="M100 360q15-73 26-78l41 78" fill="#d3c09e" /><path d="M68 295 85 264l18 33m34 0 18-33 18 31" fill="#a2a09b" /></>;
    case "sun": return <><circle cx="120" cy="101" r="62" fill="#f6d69a" />{[0,45,90,135,180,225,270,315].map((angle) => <path key={angle} d="M115 10h10v27h-10Z" fill="#f8dfab" transform={`rotate(${angle} 120 101)`} />)}<path d="M0 285Q120 236 240 284V360H0Z" fill="#81905b" /><ellipse cx="125" cy="273" rx="53" ry="25" fill="#e4d5b1" /><path d="M76 269q-20-44 9-43l27 13" fill="#f0e2bf" /><Person x={143} y={197} scale={.77} color="#e9bd78" />{[27,212].map(x => <g key={x}><path d={`M${x} 350v-95`} stroke="#668159" strokeWidth="6" /><circle cx={x} cy="245" r="17" fill="#d8a75b" /><circle cx={x} cy="245" r="8" fill="#583d32" /></g>)}</>;
    case "judgement": return <><path d="M0 302Q120 244 240 299V360H0Z" fill="#626477" /><path d="M34 178Q4 113 71 119l45 65m9 0 44-65q68-7 37 59" fill="#d2b8ae" /><Person x={120} y={129} scale={.92} color="#e8cfb1" /><path d="m136 147 63 19-4 18-62-24" fill="#dcb881" /><Burst x={192} y={178} size={18} /><Person x={76} y={278} scale={.53} color="#bbb6b0" /><Person x={160} y={283} scale={.52} color="#c0aaa1" /></>;
    case "world": return <><ellipse cx="120" cy="183" rx="84" ry="121" fill="#476457" /><ellipse cx="120" cy="183" rx="65" ry="102" fill="#a6b7a1" /><ellipse cx="120" cy="183" rx="56" ry="93" fill="#52677a" /><Person x={120} y={174} scale={1.1} color="#d6b88e" /><path d="M38 130q-29-34-23-60 30 4 38 45m149 14q29-34 23-60-30 4-38 45M44 255Q5 254 20 307q35-17 39-40m138-12q39-1 24 52-35-17-39-40" fill="#c8af80" /><Burst x={120} y={67} size={13} /></>;
    default: return <Burst x={120} y={175} size={48} />;
  }
}

export function TarotArtwork({ card }: { card: TarotCard }) {
  const id = useId().replace(/:/g, "");
  const [top, light, ground] = palettes[card.id] ?? palettes.star;
  return <svg className="tarot-artwork" viewBox="0 0 240 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`ภาพประกอบไพ่${card.name}`}>
    <defs>
      <linearGradient id={`${id}-sky`} x2=".2" y2="1"><stop stopColor={top} /><stop offset=".65" stopColor={light} /><stop offset="1" stopColor={ground} /></linearGradient>
      <radialGradient id={`${id}-glow`}><stop stopColor="#fff1cb" stopOpacity=".8" /><stop offset="1" stopColor="#e5bf82" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${id}-shade`}><stop offset=".3" stopColor="#101621" stopOpacity="0" /><stop offset="1" stopColor="#10121c" stopOpacity=".52" /></radialGradient>
      <filter id={`${id}-grain`}><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" stitchTiles="stitch" /></filter>
    </defs>
    <rect width="240" height="360" fill={`url(#${id}-sky)`} />
    <circle cx="120" cy="134" r="110" fill={`url(#${id}-glow)`} opacity=".43" />
    <path d="M0 278 59 238 99 259 158 213 240 272V360H0Z" fill={ground} opacity=".6" />
    {[27,57,182,213].map((x,i) => <circle key={x} cx={x} cy={55+i*34} r={i%2 ? 1.6 : 2.4} fill="#fff0ce" opacity=".8" />)}
    <Scene card={card} glow={`url(#${id}-glow)`} />
    <rect width="240" height="360" fill={`url(#${id}-shade)`} />
    <rect width="240" height="360" filter={`url(#${id}-grain)`} opacity=".13" style={{ mixBlendMode: "soft-light" }} />
  </svg>;
}
