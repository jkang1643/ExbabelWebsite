import { AudioLines, BatteryFull, ArrowDown, ChevronDown, ChevronLeft, Copy, Headphones, Link2, Mic, MousePointer2, Pause, Radio, Signal, Volume2, Wifi } from "lucide-react";
import type { ReactNode } from "react";
import s from "./SessionIllustrations.module.css";

function Wave() {
  return <span className={s.wave}>
    {[14,30,21,45,74,39,58,94,65,36,51,23,12,24,44,72,100,69,86,43,23,32,13,21,49,72,42,63,90,55,26,38,16,30,58,36,19,10].map((height, i) =>
      <i key={i} style={{ height: height + "%" }} />
    )}
  </span>;
}

function Phone({ children }: { children: ReactNode }) {
  return <div className={s.phone}>
    <div className={s.status}>9:41 <i /><Signal /><Wifi /><BatteryFull /></div>
    <div className={s.nav}><ChevronLeft />Sunday Service<AudioLines /></div>
    {children}
  </div>;
}

function Host() {
  return <>
    <div className={s.host}>
      <div className={s.bar}><b>Exbabel</b><span>Live Translation</span></div>
      <strong>Sunday Service</strong>
      <div className={s.input}>Speaking language <b>English</b><ChevronDown /></div>
      <div className={s.meter}><Mic /><Wave /></div>
    </div>
    <div className={s.start}><Radio /> Start Broadcasting
      <MousePointer2 className={s.cursor} fill="#101930" stroke="white" strokeWidth={1.5} />
    </div>
  </>;
}

function Translation() {
  return <>
    <div className={s.source}>
      <div><Mic /> Spoken English</div>
      <strong>Good morning, everyone.</strong>
    </div>
    <div className={s.translation}>
      <div><AudioLines /> Spanish audio <Wave /></div>
      <strong lang="es">Buenos días a todos.</strong>
    </div>
    <div className={s.convert}><ArrowDown strokeWidth={2.4} /></div>
  </>;
}

// Illustrative pattern only. A marketing example should never join a live room.
function Code() {
  const rows = [
    "111111101101001111111","100000101011001000001","101110100011101011101",
    "101110101101001011101","101110100100101011101","100000101001001000001",
    "111111101010101111111","000000001101000000000","101101111001011010101",
    "001001000111010111100","111010110001111001011","010110011011000101100",
    "101001101100101110011","000000001011010001110","111111101110011011101",
    "100000100101111100010","101110101110010010011","101110100001101101100",
    "101110101101110010110","100000100011001111001","111111101101110010101",
  ];
  return <svg className={s.code} viewBox="0 0 21 21" shapeRendering="crispEdges">
    <path fill="currentColor" d={rows.map((row,y) => [...row].map((bit,x) =>
      bit === "1" ? "M"+x+" "+y+"h1v1h-1Z" : "").join("")).join("")} />
  </svg>;
}

function Share() {
  return <>
    <div className={s.poster}>
      <strong>Scan to join</strong>
      <Code />
      <b>2UU6SV</b>
    </div>
    <div className={s.share}><Link2 /> Copy session link <Copy /></div>
  </>;
}

function Listener() {
  return <>
    <Phone>
      <div className={s.live}><i />Live captions <span>Español</span></div>
      <div className={s.captions} lang="es">
        <span>Buenos días a todos.</span>
        Nos alegra que estén aquí con nosotros.
      </div>
    </Phone>
    <div className={s.player}>
      <div><Headphones />Translated audio <span>Español</span></div>
      <div><i><Pause fill="currentColor" /></i><Wave /><Volume2 /></div>
    </div>
  </>;
}

const scenes = [
  [Host, s.broadcast, "The host selects English, checks the microphone level and starts broadcasting."],
  [Translation, s.translate, "Exbabel translates the speaker’s English greeting into Spanish audio and captions."],
  [Share, s.distribute, "The host can display a QR code or copy the session link. Sample code only."],
  [Listener, s.listen, "A listener hears Spanish audio and reads live Spanish captions on their phone."],
] as const;

export default function SessionIllustration({ index }: { index: number }) {
  const [Scene, tone, label] = scenes[index];
  return <div role="img" aria-label={label} className={s.frame + " " + tone}>
    <Scene />
  </div>;
}
