import styles from "./StreamingAnimation.module.css";

function Wave({ output = false }: { output?: boolean }) {
    return (
        <g transform={output ? "translate(365 255)" : "translate(111 255)"}>
            {Array.from({ length: 21 }, (_, i) => {
                const progress = i / 20;
                const height = 10 + Math.sin(Math.PI * progress) *
                    (22 + 42 * Math.cos(i * 1.18 + (output ? 1 : 0)) ** 2);
                const phase = (progress + (output ? 1 : 0)) / 2;
                return (
                    <rect key={i} x={(i * 6.2 - 2).toFixed(1)} y={(-height / 2).toFixed(3)} width="4.5" height={height.toFixed(3)} rx="2.25"
                        fill="#394dfe" className={styles.bar}
                        style={{ animationDelay: (0.14 + phase * 0.72) + "s, " + (phase * 2 - 3) + "s" }} />
                );
            })}
        </g>
    );
}

export default function StreamingAnimation() {
    return (
        <svg viewBox="0 0 600 450" className={styles.stage} role="img" textAnchor="middle"
            aria-label="Continuous speech-to-speech streaming. Speech input, translation and spoken output run in parallel.">
            <g className={styles.enter}>
                <text x="300" y="115" fill="#111827" fontSize="42" fontWeight="700" letterSpacing="-1.8">Continuous streaming</text>
                <text x="300" y="157" fill="#394dfe" fontSize="18" letterSpacing="2" fontWeight="700">SPEECH-TO-SPEECH</text>
            </g>
            <Wave />
            <Wave output />
            <g transform="translate(0 255)" fill="none" stroke="#394dfe" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <g className={styles.enter}>
                    <rect x="63" y="-21" width="16" height="27" rx="8" />
                    <path d="M56 -3v2a15 15 0 0 0 30 0v-2M71 14v7M64 21h14" />
                </g>
                <path className={styles.speaker} d="M508 -7h9l12 -11v36L517 7h-9zM536 -8q7 8 0 16M543 -15q13 15 0 30" />
            </g>
            <g transform="translate(300 255)">
                <g className={styles.metric}>
                    <circle r="43" fill="#394dfe" />
                    <path d="M-20 -9H19L10 -18M20 9H-19L-10 18" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
            </g>
            <g fill="#35415d" fontSize="18" fontWeight="600">
                <text x="71" y="341" className={styles.enter}>Speech in</text>
                <text x="300" y="341" className={styles.metric}>Translate</text>
                <text x="529" y="341" className={styles.speaker}>Speech out</text>
            </g>
        </svg>
    );
}
