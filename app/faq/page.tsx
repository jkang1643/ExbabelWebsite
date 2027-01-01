import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSchema from "@/components/schema/FAQSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

const canonical = "https://www.exbabel.com/faq/";
export const metadata: Metadata = {
  title: "Live AI Translation FAQ for Churches & Events | Exbabel",
  description: "Direct answers to common questions about live sermon translation, church translation equipment, conference interpretation, pricing, accuracy, and multilingual access.",
  alternates: { canonical },
  openGraph: { title: "Live AI Translation FAQ | Exbabel", description: "Answers for church AV teams, pastors and conference organizers.", url: canonical, type: "website" },
};

const groups = [
  {
    "slug": "church-services",
    "title": "Church and sermon translation",
    "items": [
      {
        "question": "What is live AI church translation?",
        "answer": "Live AI church translation turns a pastor's spoken message into translated audio or captions during the service. The congregation can follow in an available language on their own devices, while the original service continues.",
        "href": "/solutions/church-translation/"
      },
      {
        "question": "How do I provide live sermon translation for Sunday worship?",
        "answer": "Connect a clean pastor microphone feed to a computer, select the source and target languages, start the translation session and display the join QR code. Rehearse with a fluent listener and a second device before service.",
        "href": "/blog/sermon-translation-guide/"
      },
      {
        "question": "Can a church translate sermons into Spanish, Vietnamese and other languages at the same time?",
        "answer": "Yes, simultaneous multilingual software can provide several supported output languages from one sermon feed. Exbabel church plans support unlimited simultaneous available languages; verify voice and caption availability for each language.",
        "href": "/unlimited-languages/"
      },
      {
        "question": "Do congregation members need a church translation app?",
        "answer": "With Exbabel, listeners join through a browser by scanning a QR code or opening a web link. They choose a language and can use personal earbuds for translated audio. No attendee app installation is required.",
        "href": "/blog/church-translation-apps/"
      },
      {
        "question": "Can AI translate Bible names and Scripture references accurately?",
        "answer": "AI can translate many biblical references and theological terms, but errors remain possible. Evaluate names, verse numbers, theological meaning and negation with fluent reviewers using an actual sermon excerpt. Retain human assistance for important corrections.",
        "href": "/blog/church-interpreter-vs-ai-translation/"
      },
      {
        "question": "Can a small church use AI without a volunteer interpreter every Sunday?",
        "answer": "A tested AI translation workflow can support routine sermons with an AV volunteer operating the session. Keep bilingual support available for sensitive conversations and recovery if the technology fails.",
        "href": "/blog/church-interpreter-vs-ai-translation/"
      }
    ]
  },
  {
    "slug": "equipment",
    "title": "Equipment, headsets and livestreams",
    "items": [
      {
        "question": "What church translation equipment do we need?",
        "answer": "For browser-based translation, start with a clean microphone or mixer feed, a computer, reliable internet, listener phones and headphones. A USB audio interface may be needed if the console does not provide a suitable digital output.",
        "href": "/blog/church-translation-equipment/"
      },
      {
        "question": "Do church translation headsets automatically translate speech?",
        "answer": "No. A headset or wireless receiver plays an audio signal. A human interpreter or a translation engine must create the translated audio first.",
        "href": "/blog/church-translation-equipment/"
      },
      {
        "question": "Can existing translation transmitters and receivers be reused?",
        "answer": "Potentially. A compatible transmitter can accept translated audio from a separate output, depending on the hardware and routing. Verify levels, channels and cabling in the actual system before deploying.",
        "href": "/blog/church-translation-equipment/"
      },
      {
        "question": "How do we connect a church soundboard to live translation software?",
        "answer": "Use a speech-only auxiliary output or appropriate USB audio feed from the mixer to the host computer. Select that input, avoid clipping, and test with normal preaching volume.",
        "href": "/guides/mixer-setup/"
      },
      {
        "question": "Can I translate a church livestream as well as the in-person service?",
        "answer": "Exbabel supports live video translation workflows through compatible broadcast tools and RTMP input. Configure and test the specific output for your streaming setup, including timing and translated audio or captions for remote viewers.",
        "href": "/live/"
      },
      {
        "question": "What happens if the internet drops during translation?",
        "answer": "Cloud-based translation needs connectivity. Audio or captions may pause; check the host and listener networks and rejoin the session. Prepare an alternative such as bilingual assistance or translated notes.",
        "href": "/blog/church-translation-system/"
      }
    ]
  },
  {
    "slug": "events",
    "title": "Conferences, meetings and events",
    "items": [
      {
        "question": "What is the best real-time speech-to-speech translation software for conferences?",
        "answer": "The best fit depends on languages, session count, venue network, audio latency, captions, attendee access and support. Shortlist event platforms and test the same agenda and speaker audio across them rather than relying on a single vendor's claims.",
        "href": "/blog/best-real-time-translation-apps/"
      },
      {
        "question": "How does real-time translation for large conferences work?",
        "answer": "The stage or room sends a clean audio feed into a translation workflow. Attendees join the language channel of their choice using a link, phone or other supported receiver. For large conferences, load-test simultaneous rooms and audience connections.",
        "href": "/solutions/events/"
      },
      {
        "question": "Can conference organizers provide simultaneous interpretation without booths?",
        "answer": "Yes. Remote human interpretation can use online interpreter workstations; AI interpretation uses software to generate translated outputs. Both require production coordination, reliable audio and a contingency plan.",
        "href": "/blog/simultaneous-interpretation-guide/"
      },
      {
        "question": "Can I manage translated audio across multiple stages or breakout rooms?",
        "answer": "Use a separate input and session for each concurrent stage. Share room-specific access instructions, confirm all target languages and support limits, and rehearse multiple rooms running together.",
        "href": "/blog/simultaneous-interpretation-guide/"
      },
      {
        "question": "What is the difference between a meeting translator and an audience translation platform?",
        "answer": "Meeting translators are designed for interactive exchanges and speaker changes, whereas presentation-to-audience platforms distribute a speaker feed to many listeners. Confirm the desired conversation workflow and integration with your meeting platform.",
        "href": "/blog/best-real-time-translation-apps/"
      },
      {
        "question": "What are self-serve alternatives to managed event interpretation?",
        "answer": "Self-serve platforms let organizers configure the session, connect audio and share access without managing a formal interpreter booking. Verify trial access, human interpreter options, support hours, billing and room capacity for your event.",
        "href": "/blog/wordly-alternatives/"
      },
      {
        "question": "Can hybrid events combine human interpreters and AI translation?",
        "answer": "Yes, where the platform or AV system supports separate human and AI language channels. Use qualified interpreters for high-stakes content and test all routing and fallback paths before the event.",
        "href": "/blog/simultaneous-interpretation-guide/"
      }
    ]
  },
  {
    "slug": "pricing-accuracy",
    "title": "Costs, accuracy and privacy",
    "items": [
      {
        "question": "How much does AI church translation cost?",
        "answer": "Exbabel's church plans start at $39 per month for six live broadcast hours. Compare included hours, supported features, and extra usage terms on the pricing page before subscribing.",
        "href": "/pricing/"
      },
      {
        "question": "What is a broadcast hour versus a language-hour?",
        "answer": "A broadcast hour measures how long a room or session runs. A language-hour multiplies that duration by the number of active target languages. One hour in three languages is one broadcast hour or three language-hours; pricing depends on the provider.",
        "href": "/tools/translation-cost-calculator/"
      },
      {
        "question": "Is AI interpretation cheaper than human interpreters for a one-day event?",
        "answer": "It can be for routine speech across multiple languages, but costs depend on agenda, staff requirements, platform pricing, equipment and support. Include itemized human and AI quotes in the same cost model rather than assuming a fixed saving.",
        "href": "/blog/on-demand-interpretation-services/"
      },
      {
        "question": "How accurate is real-time AI speech translation?",
        "answer": "There is no single accuracy percentage that applies to every speaker or language pair. Test representative audio for meaning, omissions, names, numbers and terminology; use qualified human review for communication where mistakes have serious consequences.",
        "href": "/research/"
      },
      {
        "question": "How much delay is normal for real-time translation?",
        "answer": "Delay varies by input quality, speech rate, language, network and how the system processes speech. Measure time to first translated caption and speech and check whether delay accumulates during continuous speech.",
        "href": "/lab-test/"
      },
      {
        "question": "What privacy questions should we ask before sending sermon or event audio to AI translation?",
        "answer": "Ask which processors receive the audio and transcripts, where data is processed, retention and deletion terms, data access, and whether content can be used for model training. Check written privacy terms and obtain appropriate approvals before handling sensitive material.",
        "href": "/privacy/"
      }
    ]
  }
];

export default function TranslationFAQPage() {
  const faqs = groups.flatMap(group => group.items.map(({ question, answer }) => ({ question, answer })));
  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.exbabel.com/" }, { name: "Translation FAQ", url: canonical }]} />
      <Navbar />
      <main className="min-h-screen bg-white text-slate-900">
        <header className="bg-slate-50 pt-32 pb-14 px-5 sm:px-8 border-b border-slate-200">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm text-slate-500 mb-5"><Link href="/">Home</Link> / Translation FAQ</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl">Live translation, answered.</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">Practical answers about live AI translation, church equipment, conference interpretation, cost and accuracy.</p>
            <p className="mt-3 text-sm text-slate-500">Exbabel Editorial Team · Updated January 1, 2027</p>
            <nav aria-label="FAQ topics" className="mt-7 flex flex-wrap gap-3">{groups.map(group => (
              <a key={group.slug} href={`#${group.slug}`} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700">{group.title}</a>
            ))}</nav>
          </div>
        </header>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-14">
          {groups.map(group => (
            <section key={group.slug} id={group.slug} aria-labelledby={`${group.slug}-heading`} className="scroll-mt-24">
              <h2 id={`${group.slug}-heading`} className="mb-6 text-2xl sm:text-3xl font-bold tracking-tight">{group.title}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {group.items.map(item => (
                  <article key={item.question} className="rounded-2xl border border-slate-200 p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug">{item.question}</h3>
                    <p className="mt-3 text-slate-600 leading-relaxed">{item.answer}</p>
                    <Link href={item.href} className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:underline">Read the related guide</Link>
                  </article>
                ))}
              </div>
            </section>
          ))}
          <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Plan your multilingual service or event</h2>
            <p className="mt-2 text-slate-600">Compare the cost of different interpretation models or walk through your audio setup with our team.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/tools/translation-cost-calculator/" className="rounded-full bg-blue-700 px-5 py-3 font-semibold text-white">Calculate translation costs</Link>
              <Link href="/demo/" className="rounded-full border border-blue-700 px-5 py-3 font-semibold text-blue-700">Book a demo</Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
