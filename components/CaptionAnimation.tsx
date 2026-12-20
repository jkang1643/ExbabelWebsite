import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";
import styles from "./StreamingAnimation.module.css";

export default function CaptionAnimation() {
    const number = useRef<SVGTextElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const label = number.current;
        if (!label) return;
        if (reduced) {
            label.textContent = "200";
            return;
        }
        const count = animate(0, 200, {
            duration: 1.45,
            ease: "easeOut",
            onUpdate: value => { label.textContent = String(Math.floor(value)); },
        });
        return () => count.stop();
    }, [reduced]);

    return (
        <svg viewBox="0 0 600 450" className={styles.stage} role="img" aria-label="200 live caption languages">
            <g textAnchor="middle">
                <text ref={number} x="300" y="138" fill="#111827" fontSize="94" fontWeight="700" letterSpacing="-5">0</text>
                <text x="300" y="179" fill="#394dfe" fontSize="18" letterSpacing="2" fontWeight="700">LIVE CAPTION LANGUAGES</text>
            </g>
            <g transform="translate(300 306)">
                <g className={styles.enter}>
                    <g stroke="#c8d4ff" strokeWidth="1.5" fill="none">
                        <circle r="95" />
                        <ellipse rx="50" ry="95" />
                        <ellipse rx="95" ry="38" />
                        <path d="M-95 0H95 M0 -95V95" />
                    </g>
                    {[[68, -17], [-39, -59], [-70, 26], [39, 59], [0, -38]].map(([x, y], i) => (
                        <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
                            <circle r="5" fill="#394dfe" />
                            <circle className={styles.signal} style={{ animationDelay: i * 0.45 + "s" }} r="14" fill="#394dfe" />
                        </g>
                    ))}
                </g>
            </g>
        </svg>
    );
}
