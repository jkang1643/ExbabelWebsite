"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Check, Captions, Mic, Volume2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Script from "next/script";

import StreamingAnimation from "./StreamingAnimation";
import SecurityAnimation from "./SecurityAnimation";
import s from "./FeatureShowcase.module.css";

interface Panel {
    name: string;
    title: React.ReactNode;
    description: string;
    accentColor: string;
    animationComponent: React.ReactNode;
    badge: string;
    href: string;
    link: string;
}

const panels: Panel[] = [
    {
        name: "Languages",
        href: "/unlimited-languages/", link: "Explore language coverage",
        title: <>
          <strong>90</strong> voice languages<br/>
          <strong>200</strong> caption languages
        </>,
        description: "Each listener chooses their language. You can offer every supported language at once in the same live session.",
        accentColor: "#394DFE",
        animationComponent: <Languages />,
        badge: "Unlimited simultaneous languages",
    },
    {
        name: "Captions",
        href: "/guides/listener/", link: "See the listener guide",
        title: "Live Captions",
        description: "Listeners can read along on their phones in any of 200 languages. For everyone in the room, display live captions on a shared screen.",
        accentColor: "#8B5CF6",
        animationComponent: <Listener />,
        badge: "200 Caption Languages",
    },
    {
        name: "Speech",
        href: "/lab-test/#continuous", link: "View performance report",
        title: "Continuous Streaming Architecture",
        description: "Translated speech streams in approximately two seconds without waiting for a sentence to end. Our lab report projects a 10.2× speed advantage over segmented translation for 20 seconds of continuous speech.",
        accentColor: "#0284C7",
        animationComponent: <StreamingAnimation />,
        badge: "10.2× projected",
    },
    {
        name: "Speed",
        href: "/lab-test/#executive", link: "View performance report",
        title: "Time to First Translation",
        description: "Live captions appeared an average of 1.013 seconds after speech began in our lab test. Listeners heard the first translated audio at 2.027 seconds.",
        accentColor: "#059669",
        animationComponent: <Timing />,
        badge: "Lab results",
    },
    {
        name: "Privacy",
        href: "/privacy/", link: "Read the privacy policy",
        title: "Enterprise-Grade Security",
        description: "Exbabel encrypts data in transit and at rest. Audio is processed in real time and isn’t stored permanently unless you enable recording.",
        accentColor: "#4F46E5",
        animationComponent: <SecurityAnimation />,
        badge: "Audio privacy",
    },
];

function Listener() {
  return <div className={s.listener}>
    <div className={s.phone}>
      <strong><i/> Live captions</strong>
      <p lang="es">Buenos días a todos.<br/><span>Gracias por estar aquí.</span></p>
    </div>
    <div className={s.language}><Captions/> Español <Check/></div>
  </div>;
}

function Timing() {
  return <div className={s.timing}>
    <strong>From the start of speech</strong>
    <div><Captions/> First caption <b>1.013 s</b></div>
    <i style={{width:"45%"}}/>
    <div><Volume2/> First translated audio <b>2.027 s</b></div>
    <i style={{width:"90%"}}/>
  </div>;
}

const channels = [
  { lang: "es", name: "Español", greeting: "Buenos días", path: "M40 50 C50 50 45 19 56 19" },
  { lang: "fr", name: "Français", greeting: "Bonjour", path: "M40 50 H56" },
  { lang: "pt", name: "Português", greeting: "Bom dia", path: "M40 50 C50 50 45 81 56 81" },
];

function Languages() {
  return <div className={s.voices}>
    <svg className={s.routes} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {channels.map(({lang,path}) => <g key={lang}>
        <path d={path} />
        <path d={path} pathLength="100" className={s.pulse}/>
      </g>)}
    </svg>
    <div className={s.source}>
      <span><Mic aria-hidden="true"/>English</span>
      Good morning
      <div className={s.signal} aria-hidden="true">
        {[2,4,3,6,9,4,5,2,4,7,5,9,6,3,2,5,4,7,4,2,3].map((height,i) =>
          <i key={i} style={{height:height*11+"%",animationDelay:-i*70+"ms"}}/>
        )}
      </div>
    </div>
    <div className={s.listeners}>
      {channels.map(({lang,name,greeting}) =>
        <div key={lang} lang={lang}>
          <span><Volume2 aria-hidden="true"/>{name}</span>
          {greeting}
        </div>
      )}
    </div>
  </div>;
}


function Scene({index, pinned}: {index:number; pinned:boolean}) {
  const panel = panels[index];
  return <article className={s.scene} data-reverse={index === 2 || index === 3}
    style={{"--accent": panel.accentColor} as CSSProperties}>
    <div key={index} className={s.copy}>
      <span>{panel.badge}</span>
      <h3 className={index === 0 ? s.coverage : undefined}>{panel.title}</h3>
      <p>{panel.description}</p>
      <Link href={panel.href}>{panel.link} <ArrowRight size={17}/></Link>
    </div>
    <motion.div className={s.frame} layout={pinned ? "position" : false}
      transition={{layout:{duration:.55,ease:[.22,.8,.26,1]}}}>
      <div className={s.art} key={panel.name}>
        {panel.animationComponent}
      </div>
    </motion.div>
  </article>;
}

export default function FeatureShowcase() {
  const root = useRef<HTMLElement>(null);
  const act = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [fits, setFits] = useState(false);
  const reduced = useReducedMotion();
  const pinned = ready && fits && !reduced;

  useEffect(() => {
    const mq = matchMedia("(min-height: 720px) and (min-width: 360px), (min-width: 900px) and (min-height: 620px)");
    const update = () => setFits(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = act.current;
    if (!pinned || !root.current || !el || !window.ScrollCraft) return;
    const update = () => {
      const progress = Number(el.style.getPropertyValue("--sc-p"));
      setIndex(Math.min(panels.length - 1, Math.floor(progress * panels.length)));
    };
    const changes = new MutationObserver(update);
    changes.observe(el, {attributes:true, attributeFilter:["style"]});
    const instance = window.ScrollCraft.mount(root.current);
    const resize = new ResizeObserver(() => instance.layout());
    resize.observe(document.body);
    update();
    return () => { changes.disconnect(); resize.disconnect(); instance.destroy(); };
  }, [pinned]);

  function select(i:number) {
    const el = act.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({top:top + travel * ((i + .5) / panels.length), behavior:"instant"});
  }

  return <section ref={root} className={s.showcase} data-section="feature-showcase" aria-label="Exbabel capabilities">
    <Script src="/vendor/scrollcraft/scrollcraft.js" onReady={() => setReady(true)} onLoad={() => setReady(true)}/>
    <div key={String(pinned)} ref={act} data-sc-act={pinned ? "pin" : undefined} data-sc-span="4.5">
      <div className={s.stage} data-sc-stage={pinned || undefined}>
        <h2>Speak naturally. <span>Reach everyone.</span></h2>
        {pinned ? <>
          <nav className={s.track} aria-label="Platform capabilities">
            {panels.map((panel,i) => <button key={panel.name} aria-current={index === i ? "step" : undefined}
              onClick={() => select(i)}>{panel.name}</button>)}
          </nav>
          <Scene index={index} pinned/>
        </> : panels.map((panel,i) => <Scene key={panel.name} index={i} pinned={false}/>)}
      </div>
    </div>
  </section>;
}
