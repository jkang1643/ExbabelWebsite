"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { Headphones, Languages, Mic, QrCode } from "lucide-react";
import SessionIllustration from "./SessionIllustrations";
import s from "./SessionTour.module.css";

const steps = [
  { icon: Mic, title: "Connect your microphone",
    text: "Open Exbabel in your browser, select the language you’ll speak and check the microphone level. Start broadcasting when you’re ready." },
  { icon: Languages, title: "Translate as you speak",
    text: "Exbabel turns your speech into live captions and translated audio. Here’s how an English greeting comes through in Spanish." },
  { icon: QrCode, title: "Share one QR code",
    text: "Display the code on a screen or send the session link. Everyone joins from their own phone, with no app to install." },
  { icon: Headphones, title: "Listen or read along",
    text: "Each listener picks a language. They can hear the translation through headphones, follow the captions or use both." },
];

type Runtime = { mount: (root: HTMLElement) => { layout(): void; destroy(): void } };
declare global {
  interface Window { ScrollCraft?: Runtime }
}

// Two mirrored bends meet at the step icon. The vertical tangents line up across rows.
function wirePath(width: number, height: number) {
  const x = width / 2;
  const bend = width * .34;
  return [
    "M", x, 0,
    "C", x, height * .18, x + bend, height * .21, x + bend, height * .32,
    "S", x, height * .4, x, height * .5,
    "S", x - bend, height * .57, x - bend, height * .68,
    "S", x, height * .82, x, height,
  ].join(" ");
}

const wire = wirePath(100, 400);

export default function HowItWorksGraphic() {
  const root = useRef<HTMLOListElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const list = root.current;
    const runtime = window.ScrollCraft;
    if (!ready || !list || !runtime) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let engine: ReturnType<Runtime["mount"]> | undefined;
    const rows = Array.from(list.querySelectorAll<HTMLElement>("[data-sc-act]"));
    function measure() {
      // Convert viewport entry/exit progress to distance through each row.
      for (const row of rows) {
        const svg = row.querySelector<SVGSVGElement>("svg[data-wire]");
        if (!svg) continue;
        const { width, height } = svg.getBoundingClientRect();
        if (!width || !height) continue;
        row.style.setProperty("--ratio", String(1 + innerHeight / height));
        // Measure in screen units so the dash and dot follow the same distance
        // even with a narrow mobile column and a non-scaling stroke.
        svg.setAttribute("viewBox", "0 0 " + width + " " + height);
        const d = wirePath(width, height);
        svg.querySelectorAll("path").forEach(path => path.setAttribute("d", d));
      }
      engine?.layout();
    }
    function toggle() {
      engine?.destroy();
      engine = undefined;
      if (motion.matches && list && runtime) {
        engine = runtime.mount(list);
        measure();
      }
    }
    toggle();
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    rows.forEach(row => resize.observe(row));
    window.addEventListener("resize", measure);
    motion.addEventListener("change", toggle);
    return () => {
      motion.removeEventListener("change", toggle);
      window.removeEventListener("resize", measure);
      resize.disconnect();
      engine?.destroy();
    };
  }, [ready]);

  return (
    <div className={s.tour}>
      <Script src="/vendor/scrollcraft/scrollcraft.js" onLoad={() => setReady(!!window.ScrollCraft)} onReady={() => setReady(!!window.ScrollCraft)} />
      <header className={s.heading}>
        <p>How it works</p>
        <h2 id="session-title">From speaker to listener</h2>
      </header>
      <ol className={s.flow} ref={root}>
        {steps.map(({ icon: Icon, title, text }, index) => (
          <li className={s.row} key={title} data-sc-act="flow">
            <div className={s.copy}>
              <span>Step 0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <div className={s.channel} aria-hidden="true">
              <svg data-wire="" viewBox="0 0 100 400" preserveAspectRatio="none" fill="none">
                <path d={wire} pathLength="1" />
                <path className={s.trace} d={wire} pathLength="1" />
                <path className={s.pulse} d={wire} pathLength="1" />
              </svg>
              <div className={s.node}><Icon strokeWidth={1.8} /></div>
            </div>
            <div className={s.art}><SessionIllustration index={index} /></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
