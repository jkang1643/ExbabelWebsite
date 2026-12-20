import styles from "./StreamingAnimation.module.css";

const barCount = 45;

export default function StreamingAnimation() {
    return (
        <svg viewBox="0 0 600 450" className={styles.stage} role="img"
            aria-label="Speech flows from microphone to translated audio in about two seconds">
            <text className={styles.metric} x="300" y="197" textAnchor="middle" fill="#111827" fontSize="94" fontWeight="700" letterSpacing="-5">
                ≈2<tspan fontSize="64" dx="6">s</tspan>
            </text>
            <g transform="translate(0 284)">
                <g fill="none" stroke="#394dfe" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <g className={styles.enter}>
                        <rect x="63" y="-21" width="16" height="27" rx="8" />
                        <path d="M56 -3v2a15 15 0 0 0 30 0v-2M71 14v7M64 21h14" />
                    </g>
                    <path className={styles.speaker} d="M508 -7h9l12 -11v36L517 7h-9zM536 -8q7 8 0 16M543 -15q13 15 0 30" />
                </g>
                {Array.from({ length: barCount }, (_, i) => {
                    const progress = i / (barCount - 1);
                    const height = Math.round(8 + Math.sin(Math.PI * progress) *
                        (26 + 50 * Math.cos(i * 1.18) ** 2));
                    return (
                        <rect key={i} x={110 + i * 8.5} y={-height / 2} width="6" height={height} rx="3"
                            fill="#394dfe" className={styles.bar}
                            style={{ animationDelay: (0.14 + progress * 0.72) + "s, " + (progress * 2 - 3) + "s" }} />
                    );
                })}
            </g>
        </svg>
    );
}
