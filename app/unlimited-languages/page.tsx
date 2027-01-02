import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { comparisons, comparisonHref } from "@/lib/comparisons";
import facts from "@/data/comparison/vendor-facts.json";
import ServiceExample from "./ServiceExample";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Unlimited Simultaneous Languages for Church Translation | Exbabel",
  description: "Welcome more languages into the same service. See how Exbabel counts a live hour, compare 14 translation options, and try it at your church.",
  alternates: { canonical: "https://www.exbabel.com/unlimited-languages/" },
};

const trial = "https://app.exbabel.com/translate/checkout?plan=starter";

export default function UnlimitedLanguages() {
  return <><Navbar /><main className={styles.page}>
    <section className={styles.hero}>
      <div>
        <p className={styles.kicker}>Included on every Exbabel church plan</p>
        <h1>Unlimited simultaneous <em>languages.</em></h1>
        <p className={styles.intro}>Say yes to the next family that walks through your doors. With Exbabel, a sermon heard in ten languages uses the same live hour as a sermon heard in one. Your church pays for broadcast time. Every supported language is included.</p>
        <div className={styles.actions}><a className={styles.primary} href={trial}>Start my 30-day trial</a><a className={styles.link} href="#service-example">Compare language costs ↓</a></div>
      </div>
      <div data-story="photo" className={styles.photo}><Image src="/photos/church/church-follow-sermon.jpg" alt="A listener following a church service" fill priority sizes="(min-width: 850px) 47vw, 100vw" /></div>
    </section>
    <section id="service-example" className={styles.math}>
      <div><h2>What does one more language cost?</h2>
        <p>With Exbabel, adding a language costs $0. A Spanish-speaking family can invite a Korean-speaking neighbor, and both can hear the same sermon without your team buying another language hour.</p>
        <p>Move the slider. Keep the service at one hour and see how quickly separately billed audio languages add up.</p>
      </div><ServiceExample />
    </section>
    <section className={styles.coverage}>
      <h2>One invitation reaches the whole room.</h2>
      <div><p>Put one QR code on the welcome slide. A visitor scans it, picks a language, and follows the sermon on their own phone. No receiver to hand out or app to download.</p>
      <p>Exbabel offers spoken audio in 90 languages and written captions in 200. Audio and caption coverage differ. <Link className={styles.link} href="/demo/">Check your congregation’s languages with us</Link>.</p></div>
    </section>
    <section className={styles.evidence}>
      <h2>Compare what your church actually gets.</h2>
      <p className={styles.lede}>Start with three questions. Can everyone listen at once? Does another audio language use more billable time? Can someone choose captions instead? See how each provider handles simultaneous access and billing, then open the full comparison for audio, captions and listener features.</p>
      <div data-story="sequence" className={styles.billingModels}>
        <article><h3>Exbabel</h3><p>Run every supported language together. One hour on air uses one live hour, even when listeners choose different languages.</p><Link className={styles.link} href="/pricing/">See included hours →</Link></article>
        <article><h3>Glossa</h3><p>Glossa meters translated time by language. For continuous translation, three languages running for an hour use three language-hours.</p><a className={styles.link} href={facts.glossa.features.billingUnit.source}>Read Glossa’s terms ↗</a></article>
        <article><h3>Polyglossia</h3><p>Speech is priced per language. Text bundles several languages, so check which outputs your congregation needs before budgeting.</p><a className={styles.link} href={facts.polyglossia.features.billingUnit.source}>Read Polyglossia’s terms ↗</a></article>
      </div>
      <h3>Explore all {comparisons.length} provider comparisons</h3>
      <div className={styles.directory}>{comparisons.map(provider => {
        const vendor = facts[provider.slug as keyof typeof facts];
        const { billingUnit, simultaneous } = vendor.features;
        return <details key={provider.slug}><summary>{provider.name}</summary>
          <div><p><b>How time is billed.</b> {billingUnit.value} <a href={billingUnit.source}>Billing source ↗</a></p>
          <p><b>Languages in one session.</b> {simultaneous.value} <a href={simultaneous.source}>Coverage source ↗</a></p>
          <Link href={comparisonHref(provider.slug)}>Compare Exbabel and {provider.name} →</Link></div>
        </details>;
      })}</div>
    </section>
    <section className={styles.close}><div><h2>Let your next Sunday service be the demo.</h2>
      <p>Start your free trial, share the session link, and invite families to listen in the languages they use at home. Every supported language is yours to use from the first service.</p>
      <p>Starter includes a 30-day free trial and six live hours per month. Pro and Unlimited include more hours. With overage enabled, each extra broadcast hour costs $10 across all active languages.</p>
      <div className={styles.actions}><a className={styles.primary} href={trial}>Start my 30-day trial</a><Link className={styles.link} href="/pricing/">Compare church plans →</Link></div>
    </div></section>
  </main><Footer /></>;
}
