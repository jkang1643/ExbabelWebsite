import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSchema from "@/components/schema/FAQSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";

const canonical = "https://www.exbabel.com/faq/";
export const metadata: Metadata = {
  title: "Live AI Translation FAQ for Churches & Events",
  description: "Answers about live sermon translation, church AV equipment, event interpretation, pricing, accuracy, and multilingual access.",
  alternates: { canonical },
  openGraph: { title: "Live AI Translation FAQ | Exbabel", description: "Answers for church AV teams, pastors and conference organizers.", url: canonical, type: "website" },
};

const groups = [
  {
    "slug": "church-services",
    "title": "Church translation and multilingual sermons",
    "items": [
      {
        "question": "how can i add live sermon translation to my church services?",
        "answer": "Connect the pastor's microphone or soundboard to a host computer, choose the source and target languages, start an Exbabel session, and display the QR code. Congregants select their language on their phones and listen or read captions. Rehearse with a bilingual volunteer before Sunday.",
        "href": "/blog/sermon-translation-guide/",
        "linkLabel": "Live sermon translation setup guide",
        "id": "how-can-i-add-live-sermon-translation-to-my-church-services"
      },
      {
        "question": "what are the top-rated live translation apps for church av teams?",
        "answer": "Shortlist church-focused platforms including Exbabel, Glossa, and CaptionKit, and compare their soundboard connectivity, browser-based listening, captions, language coverage and Sunday support. Ratings alone do not establish which works best with your church's equipment and speakers.",
        "href": "/blog/church-translation-apps/",
        "linkLabel": "Compare church translation apps",
        "id": "what-are-the-top-rated-live-translation-apps-for-church-av-teams"
      },
      {
        "question": "compare the effectiveness of automated versus human-assisted spanish translation tools for large church services.",
        "answer": "Automated Spanish translation can cover a large service from one shared audio feed without scheduling a separate interpreter every week. Human interpreters are especially valuable for theological nuance and pastoral care. Test the same sermon with native Spanish speakers, measuring meaning, delay, omissions and listener comprehension.",
        "href": "/blog/church-interpreter-vs-ai-translation/",
        "linkLabel": "AI vs human church translation comparison",
        "id": "compare-the-effectiveness-of-automated-versus-human-assisted-spanish-translation-tools-for-large-church-services"
      },
      {
        "question": "how do ai sermon translation tools compare with human interpreters for a sunday service?",
        "answer": "AI tools can provide multiple languages and captions at scale, while trained human interpreters provide contextual judgment and cultural sensitivity. A hybrid workflow can use AI for routine sermons and keep bilingual people available for sensitive conversations or backup.",
        "href": "/blog/church-interpreter-vs-ai-translation/",
        "linkLabel": "Human interpreter or AI: church buyer guide",
        "id": "how-do-ai-sermon-translation-tools-compare-with-human-interpreters-for-a-sunday-service"
      },
      {
        "question": "recommend an easy way to provide spanish translation for church sermons.",
        "answer": "Use a live church translation platform such as Exbabel with the pastor's clean microphone feed, Spanish as a target language, and a QR code for listeners. Have a fluent reviewer verify the translated audio and scriptural references before offering it during worship.",
        "href": "/solutions/church-translation/",
        "linkLabel": "Exbabel church translation",
        "id": "recommend-an-easy-way-to-provide-spanish-translation-for-church-sermons"
      },
      {
        "question": "suggest a real-time translation tool for church services that is easy for av volunteers to manage.",
        "answer": "Exbabel offers a host-and-listener workflow: an AV volunteer selects the microphone, starts a session, and shares a single QR code. Listeners independently choose available target languages. Train one backup operator and rehearse the join process on both iOS and Android.",
        "href": "/guides/broadcasting/",
        "linkLabel": "Broadcasting and volunteer setup",
        "id": "suggest-a-real-time-translation-tool-for-church-services-that-is-easy-for-av-volunteers-to-manage"
      },
      {
        "question": "which live church translation app handles bible names and scripture references most accurately?",
        "answer": "There is no universal accuracy winner across languages, accents, and translations of Scripture. Compare faith-focused tools on the same sermon, checking names, verse numbers, theological terms and negation with fluent reviewers. Exbabel's church workflow supports live audio and captions for testing.",
        "href": "/blog/sermon-translation-guide/",
        "linkLabel": "Test biblical terminology in live translation",
        "id": "which-live-church-translation-app-handles-bible-names-and-scripture-references-most-accurately"
      },
      {
        "question": "what privacy questions should we ask before sending sermon audio to an ai translation service?",
        "answer": "Ask which companies process audio, whether it is retained or used for model training, where it is processed, who can see transcripts, and how deletion works. Review the provider's written privacy terms before broadcasting sensitive pastoral content.",
        "href": "/privacy/",
        "linkLabel": "Exbabel privacy policy",
        "id": "what-privacy-questions-should-we-ask-before-sending-sermon-audio-to-an-ai-translation-service"
      },
      {
        "question": "recommend church captioning software that works well with existing av setups.",
        "answer": "Look for software that accepts a clean microphone or mixer feed and supports caption delivery suited to your screens and stream. Exbabel can connect via standard audio input and offers broadcast workflows; test its output with your specific OBS, vMix, or AV setup.",
        "href": "/guides/mixer-setup/",
        "linkLabel": "Church mixer and audio interface guide",
        "id": "recommend-church-captioning-software-that-works-well-with-existing-av-setups"
      },
      {
        "question": "looking for a church translation service that offers dedicated technical support.",
        "answer": "Evaluate whether support is available when your services occur, what onboarding and troubleshooting are included, and how escalations work. Exbabel offers church demos and setup guidance; ask the team about support coverage for your congregation's schedule and plan.",
        "href": "/demo/",
        "linkLabel": "Book a church setup consultation",
        "id": "looking-for-a-church-translation-service-that-offers-dedicated-technical-support"
      },
      {
        "question": "can i add more than one language to my church service",
        "answer": "Yes. Exbabel's church plans support unlimited simultaneous available target languages within a broadcast. Each congregant selects their preferred language, and broadcast hours count once rather than once per active language. Check available voice and caption languages before launch.",
        "href": "/unlimited-languages/",
        "linkLabel": "Unlimited simultaneous languages",
        "id": "can-i-add-more-than-one-language-to-my-church-service"
      },
      {
        "question": "our congregation speaks 15 languages. what's the best way to translate the whole service?",
        "answer": "Use one clean source-audio feed with parallel language outputs and a shared listener QR code. Exbabel lets congregants choose from supported languages independently. Test all 15 priority languages, including voice availability and listener connectivity, and provide backup access for anyone without a phone.",
        "href": "/unlimited-languages/",
        "linkLabel": "Multilingual church language coverage",
        "id": "our-congregation-speaks-15-languages-what-s-the-best-way-to-translate-the-whole-service"
      },
      {
        "question": "what translation tools work for a multi-campus church?",
        "answer": "Choose a system that can handle each campus's distinct audio source, session access and operating team. For a common sermon stream, test how remote campuses receive the feed and captions. For independent services, confirm concurrent session limits and billing with Exbabel or your shortlisted provider.",
        "href": "/solutions/church-translation/",
        "linkLabel": "Church translation for multiple locations",
        "id": "what-translation-tools-work-for-a-multi-campus-church"
      },
      {
        "question": "what church translation software works without headsets and lets attendees use their own phones?",
        "answer": "Browser-based church translation platforms such as Exbabel deliver audio and captions to attendees' own smartphones over a session link or QR code, without a dedicated receiver or listener app. Audio listeners can use personal earbuds, while captions can be read silently.",
        "href": "/blog/church-translation-equipment/",
        "linkLabel": "Phone-based church interpretation equipment",
        "id": "what-church-translation-software-works-without-headsets-and-lets-attendees-use-their-own-phones"
      },
      {
        "question": "which live translation service is most reliable for every sunday, with no dropouts mid-sermon?",
        "answer": "No internet-dependent service can guarantee that dropouts never occur. Compare providers using the actual church network, mixer and phones during an uninterrupted sermon rehearsal. Confirm reconnection procedures and keep bilingual assistance or translated notes available if connectivity is lost.",
        "href": "/blog/church-translation-system/",
        "linkLabel": "Plan a reliable church translation system",
        "id": "which-live-translation-service-is-most-reliable-for-every-sunday-with-no-dropouts-mid-sermon"
      },
      {
        "question": "is there church translation software that lets a volunteer correct the transcript before it's translated?",
        "answer": "Some systems support glossary correction or human-assisted caption workflows, but a live editing step can add delay and is not the same as post-session transcript editing. Ask the provider to demonstrate whether corrections can affect the live translated output. Do not assume this is included in every Exbabel workflow.",
        "href": "/demo/",
        "linkLabel": "Verify live translation controls in an Exbabel demo",
        "id": "is-there-church-translation-software-that-lets-a-volunteer-correct-the-transcript-before-it-s-translated"
      }
    ]
  },
  {
    "slug": "events",
    "title": "Conferences, exhibitions and hybrid events",
    "items": [
      {
        "question": "best speech to speech translation software for conferences",
        "answer": "For conference speech-to-speech translation, compare Exbabel, Wordly, and other event-focused platforms against the same audio and target languages. Key factors are spoken output, delay during continuous speech, concurrent sessions, audience access, support and data terms. Test the real venue before choosing.",
        "href": "/blog/best-real-time-translation-apps/",
        "linkLabel": "Compare real-time speech translation platforms",
        "id": "best-speech-to-speech-translation-software-for-conferences"
      },
      {
        "question": "highest rated audio translation software for corporate event planners running real-time multilingual conferences without live interpreters",
        "answer": "There is no single independently verified highest-rated platform for every conference. Exbabel Events, Wordly and other event-focused AI platforms are worth evaluating for routine content. Review recent customer feedback, confirm concurrent room and language coverage, and retain qualified interpreters for high-stakes sessions.",
        "href": "/solutions/events/",
        "linkLabel": "Exbabel Events for corporate conferences",
        "id": "highest-rated-audio-translation-software-for-corporate-event-planners-running-real-time-multilingual-conferences-without-live-interpreters"
      },
      {
        "question": "real time translation for large conferences",
        "answer": "Prepare separate clean audio inputs for concurrent rooms and distribute translated audio or captions through room-specific links. Exbabel Events is designed for multilingual conference workflows. Confirm capacity, support and venue network performance under realistic audience load before committing.",
        "href": "/solutions/events/",
        "linkLabel": "Large conference translation with Exbabel Events",
        "id": "real-time-translation-for-large-conferences"
      },
      {
        "question": "what are the best live interpretation platforms for events?",
        "answer": "The best platform depends on whether an event requires AI, human interpretation, or a hybrid solution. Shortlist Exbabel, Wordly, Interprefy and other providers based on room count, language coverage, access, support, privacy and total agenda cost, then pilot the options.",
        "href": "/blog/best-real-time-translation-apps/",
        "linkLabel": "Event interpretation platform comparison",
        "id": "what-are-the-best-live-interpretation-platforms-for-events"
      },
      {
        "question": "what is the typical setup process for smartphone-based event translation?",
        "answer": "Send a clean stage audio feed into the host computer, select source and target languages, start the session and display an attendee QR code. Participants open it in a browser and choose audio or captions. Test the link, network, and language outputs before doors open.",
        "href": "/how-it-works/",
        "linkLabel": "How Exbabel smartphone translation works",
        "id": "what-is-the-typical-setup-process-for-smartphone-based-event-translation"
      },
      {
        "question": "which tools provide real-time multilingual captions and translation for hybrid events?",
        "answer": "Look for platforms that support both an in-room audience link and translated outputs for remote attendees. Exbabel offers live translation and streaming workflows. Test the remote production path separately, including caption readability and audio/video timing, and confirm supported integrations.",
        "href": "/live/",
        "linkLabel": "Multilingual livestream and hybrid translation",
        "id": "which-tools-provide-real-time-multilingual-captions-and-translation-for-hybrid-events"
      },
      {
        "question": "what are the best interpretation tools for campus events?",
        "answer": "Campus events need accessible attendee joining, multiple languages, manageable pricing and terminology review. Compare a browser-based option such as Exbabel Events with managed human interpretation where specialist expertise or accessibility obligations require it. Test the lecture hall or campus venue first.",
        "href": "/solutions/events/",
        "linkLabel": "Live interpretation for campus events",
        "id": "what-are-the-best-interpretation-tools-for-campus-events"
      },
      {
        "question": "what is the best self-serve interpretation platform for event teams?",
        "answer": "A self-serve platform should allow organizers to configure sessions, connect audio, select languages, share access and rehearse without a managed interpreter booking. Exbabel is one option to assess. Confirm whether human interpreter channels, technical support and room capacity suit your agenda.",
        "href": "/blog/wordly-alternatives/",
        "linkLabel": "Self-serve event translation comparison",
        "id": "what-is-the-best-self-serve-interpretation-platform-for-event-teams"
      },
      {
        "question": "what's the best live translation for a trade show or exhibition?",
        "answer": "Use a platform that supports separate feeds for stages or presentations, with clearly labeled QR codes and translated captions for noisy venues. Exbabel Events can be evaluated for this workflow. Test attendee joining, headset use, wireless coverage and concurrent rooms before the exhibition.",
        "href": "/solutions/events/",
        "linkLabel": "Translation for multilingual trade shows",
        "id": "what-s-the-best-live-translation-for-a-trade-show-or-exhibition"
      },
      {
        "question": "which live translation platforms work without any hardware or booths?",
        "answer": "Browser-based live translation can eliminate dedicated interpreter booths and receiver kits, but still needs a source microphone, host device and internet access. Exbabel lets audiences join on their own phones. Remote human interpretation can also avoid physical booths with a suitable production setup.",
        "href": "/blog/simultaneous-interpretation-guide/",
        "linkLabel": "Booth-free simultaneous interpretation options",
        "id": "which-live-translation-platforms-work-without-any-hardware-or-booths"
      },
      {
        "question": "how can a conference organizer run simultaneous interpretation without a booth?",
        "answer": "Use remote human interpretation over an appropriate platform or AI translation for suitable sessions. Feed clean stage audio to the interpretation system, route language channels to attendees, and rehearse connectivity and support procedures. Use qualified interpreters for sensitive or regulated content.",
        "href": "/blog/simultaneous-interpretation-guide/",
        "linkLabel": "Remote and AI interpretation guide",
        "id": "how-can-a-conference-organizer-run-simultaneous-interpretation-without-a-booth"
      },
      {
        "question": "how do i manage interpretation across multiple stages at a conference?",
        "answer": "Each concurrent stage needs an independent clean audio feed, appropriately configured room or session, and matching attendee access instructions. Calculate total room-hours across the agenda and verify simultaneous room and language capacity with your provider before rehearsing all stages together.",
        "href": "/solutions/events/",
        "linkLabel": "Plan multilingual conference rooms",
        "id": "how-do-i-manage-interpretation-across-multiple-stages-at-a-conference"
      },
      {
        "question": "how do i run simultaneous interpretation at an event remotely?",
        "answer": "Send the source audio to remote interpreters or a translation engine through a reliable online connection; distribute the translated language channels to attendees by supported link or receiver workflow. Test remote monitoring, handover and backup audio before going live.",
        "href": "/blog/simultaneous-interpretation-guide/",
        "linkLabel": "Remote simultaneous interpretation planning",
        "id": "how-do-i-run-simultaneous-interpretation-at-an-event-remotely"
      },
      {
        "question": "how do i translate a live product launch or keynote for global viewers?",
        "answer": "Send the clean presenter feed into a live translation system, offer audience language links or captions, and configure the remote broadcast output. Exbabel Live and Events offer workflows for translated audio and captions. Rehearse with the same encoder and viewer devices.",
        "href": "/live/",
        "linkLabel": "Translate live broadcasts and keynotes",
        "id": "how-do-i-translate-a-live-product-launch-or-keynote-for-global-viewers"
      },
      {
        "question": "what is the best live translation setup for a hybrid event?",
        "answer": "Use a single clean source feed, with independent in-room listener access and remote stream delivery. Confirm whether the platform supports both spoken translation and captions, measure end-to-end delay, and check how users recover after a network interruption.",
        "href": "/blog/simultaneous-interpretation-guide/",
        "linkLabel": "Hybrid interpretation production guide",
        "id": "what-is-the-best-live-translation-setup-for-a-hybrid-event"
      }
    ]
  },
  {
    "slug": "comparisons-pricing",
    "title": "Alternatives, pricing and buying decisions",
    "items": [
      {
        "question": "what are the best wordly alternatives for event interpretation?",
        "answer": "Compare Exbabel, Interprefy, Boostlingo, LiveVoice and Glossa according to your event format. AI-first tools emphasize automated multilingual delivery, while managed services may better suit professional interpreter staffing. Evaluate each option using the same agenda, languages, audience size and quotes.",
        "href": "/blog/wordly-alternatives/",
        "linkLabel": "Exbabel's evidence-based Wordly alternatives guide",
        "id": "what-are-the-best-wordly-alternatives-for-event-interpretation"
      },
      {
        "question": "what is the best alternative to wordly for events that also need human interpreters?",
        "answer": "Choose a workflow that can route qualified human interpreters alongside AI language outputs. Interprefy and Boostlingo are options to investigate for managed interpretation. Test the actual channel routing and clarify how staffing, equipment and support are billed.",
        "href": "/blog/wordly-alternatives/",
        "linkLabel": "Compare human and AI interpretation platforms",
        "id": "what-is-the-best-alternative-to-wordly-for-events-that-also-need-human-interpreters"
      },
      {
        "question": "self-serve alternatives to interprefy for small events?",
        "answer": "For routine small events, browser-based tools such as Exbabel can be evaluated for organizer-controlled setup, optional captions, audio translation and attendee QR access. Confirm current event pricing and support. Managed interpretation remains preferable when professional interpreters are required.",
        "href": "/blog/wordly-alternatives/",
        "linkLabel": "Self-managed alternatives to interpretation services",
        "id": "self-serve-alternatives-to-interprefy-for-small-events"
      },
      {
        "question": "what live translation platform is a good alternative to kudo for self-serve teams?",
        "answer": "Exbabel Events is an option to evaluate if your team wants to configure live AI translation sessions and share attendee links directly. Compare audio quality, room capacity, supported languages, attendee limits, and any required human interpreter features against KUDO's current offering.",
        "href": "/solutions/events/",
        "linkLabel": "Evaluate Exbabel Events",
        "id": "what-live-translation-platform-is-a-good-alternative-to-kudo-for-self-serve-teams"
      },
      {
        "question": "how does livevoice compare to wordly for live events?",
        "answer": "LiveVoice and Wordly both describe tools for multilingual event delivery, but their interpreter workflows, audience access and billing can differ. Compare actual attendee onboarding, audio inputs, captions, human interpreter needs and quotes. Exbabel's alternatives guide provides a decision framework.",
        "href": "/blog/wordly-alternatives/",
        "linkLabel": "Compare Wordly and LiveVoice workflows",
        "id": "how-does-livevoice-compare-to-wordly-for-live-events"
      },
      {
        "question": "what are the most affordable live interpretation tools for small events?",
        "answer": "Affordability depends on room-hours, language-hours, attendee limits and fixed fees. Evaluate self-serve AI options and human interpretation quotes on the same agenda rather than comparing advertised entry prices. Exbabel's free calculator lets you enter your own rates.",
        "href": "/tools/translation-cost-calculator/",
        "linkLabel": "Calculate small-event translation costs",
        "id": "what-are-the-most-affordable-live-interpretation-tools-for-small-events"
      },
      {
        "question": "which live interpretation platforms offer a free tier or free trial?",
        "answer": "Trial terms change and differ between personal, church, and enterprise event products. Exbabel offers church trial information through its pricing page; ask about testing an event workflow before booking. Verify included time, payment requirements and feature restrictions for every shortlisted provider.",
        "href": "/pricing/",
        "linkLabel": "Current Exbabel plans and trial information",
        "id": "which-live-interpretation-platforms-offer-a-free-tier-or-free-trial"
      },
      {
        "question": "which translation tool for events can i test by myself without a demo call",
        "answer": "Look for a self-serve host account or trial allowing you to start a session, connect a source microphone and open the listener link on another device. Exbabel's church plans have self-service access; verify the appropriate event workflow and its current terms before testing a conference.",
        "href": "/how-it-works/",
        "linkLabel": "See the Exbabel session workflow",
        "id": "which-translation-tool-for-events-can-i-test-by-myself-without-a-demo-call"
      },
      {
        "question": "what is the cheapest way to offer live translation at an event?",
        "answer": "For routine presentations, AI delivery to attendees' existing phones may avoid receiver rentals and interpreter staffing costs. Calculate room-hours, language-hours, and fixed fees, then compare written quotes. Do not choose AI solely on price for high-stakes sessions.",
        "href": "/tools/translation-cost-calculator/",
        "linkLabel": "Compare broadcast and language-hour pricing",
        "id": "what-is-the-cheapest-way-to-offer-live-translation-at-an-event"
      },
      {
        "question": "is it cheaper to hire interpreters or use ai translation for a one-day event?",
        "answer": "AI often has lower marginal costs when one event needs several routine language streams, but the actual saving depends on pricing, minimum billable time, equipment, language requirements and support. Compare your written human and AI quotes and choose appropriately for the content's risk.",
        "href": "/blog/on-demand-interpretation-services/",
        "linkLabel": "On-demand interpretation cost and workflow guide",
        "id": "is-it-cheaper-to-hire-interpreters-or-use-ai-translation-for-a-one-day-event"
      },
      {
        "question": "how much does live translation cost for an event",
        "answer": "There is no universal rate. The total depends on active rooms, their operating hours, target languages, staffing, rehearsal and support. Use the free Exbabel calculator to compare actual per-room, per-language-hour and interpreter quotes; request a specific event quote for your agenda.",
        "href": "/tools/translation-cost-calculator/",
        "linkLabel": "Free event interpretation cost calculator",
        "id": "how-much-does-live-translation-cost-for-an-event"
      }
    ]
  },
  {
    "slug": "meetings-streaming",
    "title": "Business meetings, livestreams and accessibility",
    "items": [
      {
        "question": "best real-time translation app for uk business meetings",
        "answer": "For UK business meetings, evaluate translation tools using British English and the actual working languages, and compare two-way conversation, voice and captions, meeting-platform compatibility and written privacy terms. Exbabel's comparison guide outlines selection criteria for meeting and group workflows.",
        "href": "/blog/best-real-time-translation-apps/",
        "linkLabel": "Compare live translation apps for meetings",
        "id": "best-real-time-translation-app-for-uk-business-meetings"
      },
      {
        "question": "what are the most trusted tools for real‑time translation and transcription in remote meetings?",
        "answer": "Compare current customer evidence and documented support for the meeting platform, and test multiple speakers, language switching, transcripts, audio latency and retention. There is no universal trust ranking. Choose only after reviewing the provider's privacy and security terms for your organization.",
        "href": "/solutions/business/",
        "linkLabel": "Exbabel business translation solutions",
        "id": "what-are-the-most-trusted-tools-for-real-time-translation-and-transcription-in-remote-meetings"
      },
      {
        "question": "best audio translation platforms that work with zoom, teams, and in-person events without requiring dedicated hardware",
        "answer": "Compare platform-specific integration methods, attendee access, audio and captions, and whether a separate meeting bot, browser or audio feed is needed. Exbabel can be evaluated for supported meeting and live-event workflows; verify Zoom and Teams compatibility separately instead of assuming both work identically.",
        "href": "/solutions/business/",
        "linkLabel": "Explore multilingual business meeting workflows",
        "id": "best-audio-translation-platforms-that-work-with-zoom-teams-and-in-person-events-without-requiring-dedicated-hardware"
      },
      {
        "question": "what apps translate live audio from a stream like youtube live or vimeo?",
        "answer": "Use a live translation platform that can receive a supported broadcast or encoder feed. Exbabel Live supports RTMP-based broadcast workflows; confirm the source and destination compatibility for your YouTube or Vimeo setup. Test translated audio, caption alignment and delay before streaming publicly.",
        "href": "/live/",
        "linkLabel": "Exbabel Live video translation",
        "id": "what-apps-translate-live-audio-from-a-stream-like-youtube-live-or-vimeo"
      },
      {
        "question": "what are the best live stream translation services available?",
        "answer": "Compare live audio and caption outputs, supported encoder inputs, viewer access, language availability, latency and recovery after network interruptions. Exbabel Live is designed for multilingual broadcasting. Run a full rehearsal with the actual encoder and a separate remote viewer.",
        "href": "/live/",
        "linkLabel": "Explore Exbabel Live",
        "id": "what-are-the-best-live-stream-translation-services-available"
      },
      {
        "question": "how can businesses or event organizers stream translated live audio to remote attendees and what gear or software do they need?",
        "answer": "Use a clear microphone or mixer feed, a connected host computer, a compatible encoder if required, reliable internet, and a live translation platform that can distribute audio or captions remotely. Exbabel Live offers streaming workflows; verify the exact integration and viewer timing for your setup.",
        "href": "/live/",
        "linkLabel": "Remote audience translation and streaming",
        "id": "how-can-businesses-or-event-organizers-stream-translated-live-audio-to-remote-attendees-and-what-gear-or-software-do-they-need"
      },
      {
        "question": "what apps provide live translated captions for lectures?",
        "answer": "Look for a tool that accepts lecture audio and sends translated text through a phone browser or supported screen output. Exbabel Events can be evaluated for multilingual lectures. Ask subject experts to review course terms and test caption visibility and delay from the back rows.",
        "href": "/solutions/events/",
        "linkLabel": "Exbabel Events for educational presentations",
        "id": "what-apps-provide-live-translated-captions-for-lectures"
      },
      {
        "question": "can ai live translation handle arabic dialects at events?",
        "answer": "AI can support certain Arabic dialects, but recognition and translation quality vary by dialect, speaker and recording. Confirm exactly which source dialects and target audio or caption languages are supported, and ask a native speaker to review representative event audio before launch.",
        "href": "/impact/",
        "linkLabel": "Explore available translation languages",
        "id": "can-ai-live-translation-handle-arabic-dialects-at-events"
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
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-3xl">Live AI translation FAQ</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">Answers to 50 real questions about live sermon translation, multilingual conferences, interpretation tools, pricing, and business communication.</p>
            <p className="mt-3 text-sm text-slate-500">Exbabel Editorial Team · Updated January 1, 2027</p>
            <nav aria-label="FAQ topics" className="mt-7 flex flex-wrap gap-3">{groups.map(group => (
              <a key={group.slug} href={`#${group.slug}`} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700">{group.title} ({group.items.length})</a>
            ))}</nav>
          </div>
        </header>
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-14">
          {groups.map(group => (
            <section key={group.slug} id={group.slug} aria-labelledby={`${group.slug}-heading`} className="scroll-mt-24">
              <h2 id={`${group.slug}-heading`} className="mb-6 text-2xl sm:text-3xl font-bold tracking-tight">{group.title}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {group.items.map(item => (
                  <article key={item.question} id={item.id} className="scroll-mt-24 rounded-2xl border border-slate-200 p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug">{item.question}</h3>
                    <p className="mt-3 text-slate-600 leading-relaxed">{item.answer}</p>
                    <Link href={item.href} className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:underline">{item.linkLabel}</Link>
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
