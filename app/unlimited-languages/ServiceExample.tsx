"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function ServiceExample() {
  const [languages, setLanguages] = useState(2);
  return <div className={styles.example}>
    <label htmlFor="language-count">Languages at your one-hour service <strong>{languages}</strong></label>
    <input id="language-count" type="range" min="1" max="6" value={languages}
      onChange={event => setLanguages(Number(event.target.value))} aria-valuetext={languages + (languages === 1 ? " language" : " languages")} />
    <div className={styles.results} aria-live="polite">
      <div><span>Exbabel</span><strong aria-hidden="true">$</strong>1 billable broadcast hour</div>
      <div><span>Per-language providers</span><strong aria-hidden="true">{"$".repeat(languages)}</strong>{languages} billable language-{languages === 1 ? "hour" : "hours"}</div>
    </div>
    <small>Each $ represents one billable hour. This example assumes continuous audio in every selected language. Actual dollar rates vary by provider.</small>
  </div>;
}
