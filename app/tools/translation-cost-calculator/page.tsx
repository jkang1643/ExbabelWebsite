import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import TranslationCostCalculator from "@/components/TranslationCostCalculator";

const canonical = "https://www.exbabel.com/tools/translation-cost-calculator/";
export const metadata: Metadata = {
  title: "Translation Cost Calculator: AI vs Human Interpreters | Exbabel",
  description: "Free calculator for church and conference translation costs. Compare broadcast-hour pricing, language-hours and human interpreter quotes using your own event agenda.",
  alternates: { canonical },
};

export default function TranslationCostCalculatorPage() {
  return <>
    <BreadcrumbSchema items={[{ name: "Home", url: "https://www.exbabel.com/" }, { name: "Translation cost calculator", url: canonical }]} />
    <Navbar />
    <main className="min-h-screen bg-white text-slate-900 pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <header className="mb-8">
          <p className="text-sm text-slate-500 mb-4"><Link href="/">Home</Link> / Translation cost calculator</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Translation cost calculator</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl">Compare the cost of live AI translation and human interpretation for a church service or event. Enter your actual quotes and agenda in USD.</p>
        </header>
        <TranslationCostCalculator />
        <section className="mt-12 border-t border-slate-200 pt-8 max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold">How to compare event translation costs</h2>
          <p>For a two-hour keynote and three one-hour simultaneous breakouts, the total is five active room-hours. If all rooms need three target languages, that is fifteen language-hours. Providers may charge by either unit or an event package.</p>
          <p>Include preparation, interpreter minimum bookings, platform charges, room equipment, network costs, technician support and taxes in your comparison. A hybrid workflow may be appropriate when certain sessions need professional human interpretation.</p>
          <p>Related resources: <Link className="text-blue-700 underline" href="/blog/simultaneous-interpretation-guide/">event interpretation guide</Link>, <Link className="text-blue-700 underline" href="/blog/church-translation-equipment/">church equipment guide</Link>, <Link className="text-blue-700 underline" href="/faq/">live translation FAQ</Link> and <Link className="text-blue-700 underline" href="/pricing/">Exbabel church pricing</Link>.</p>
        </section>
      </div>
    </main>
    <Footer />
  </>;
}
