import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";
import { isCalendlyBookingMessage } from "../lib/calendly-booking-event";
const frame = {} as Window;
const confirmed = {
  origin: "https://calendly.com",
  source: frame,
  data: { event: "calendly.event_scheduled" },
};
assert.equal(isCalendlyBookingMessage(confirmed, frame), true);
assert.equal(
  isCalendlyBookingMessage(
    { ...confirmed, origin: "https://untrusted.example" },
    frame,
  ),
  false,
);
assert.equal(
  isCalendlyBookingMessage({ ...confirmed, source: {} as Window }, frame),
  false,
);
assert.equal(
  isCalendlyBookingMessage(
    { ...confirmed, data: { event: "calendly.date_and_time_selected" } },
    frame,
  ),
  false,
);
assert.equal(isCalendlyBookingMessage(confirmed, null), false);

const context = vm.createContext({});
vm.runInContext(readFileSync("cloudfront-function.js", "utf8"), context);
const request = (uri: string, host = "www.exbabel.com", querystring = {}) =>
  context.handler({
    request: { uri, headers: { host: { value: host } }, querystring },
  });
for (const uri of ["/solutions/churches", "/solutions/churches/", "/solutions/churches/index.html", "/solutions/church-translation", "/solutions/church-translation/index.html"]) {
  const result = request(uri);
  assert.equal(result.statusCode, 301);
  assert.equal(
    result.headers.location.value,
    "https://www.exbabel.com/solutions/church-translation/",
  );
}
assert.equal(request("/solutions/church-translation/", "exbabel.com").statusCode, 301);
assert.equal(
  request("/solutions/church-translation/").uri,
  "/solutions/church-translation/index.html",
);
assert.equal(
  request("/blog/church-translation-system").uri,
  "/blog/church-translation-system/index.html",
);
assert.equal(request("/favicon.ico").uri, "/favicon.ico");
assert.equal(
  request("/solutions/church-translation", "www.exbabel.com", {
    utm_source: { value: "church%20newsletter" },
  }).headers.location.value,
  "https://www.exbabel.com/solutions/church-translation/?utm_source=church%20newsletter",
);

const htmlPath = "out/solutions/church-translation/index.html";
assert.ok(
  existsSync(htmlPath),
  "Build the static export before running this check",
);
const html = readFileSync(htmlPath, "utf8");
assert.equal((html.match(/<h1\b/g) || []).length, 1);
assert.ok(
  html.includes(
    '<link rel="canonical" href="https://www.exbabel.com/solutions/church-translation/"',
  ),
);
assert.ok(
  html.includes("Church Translation System for Live Services | Exbabel</title>"),
);
assert.ok(html.includes('name="robots" content="index, follow"'));
assert.ok(html.includes("What happens if the connection drops?"));
assert.ok(html.includes("Compatible input"));
assert.ok(html.includes("Illustrative listener preview"));
assert.ok(html.includes("Preview caption language"));
assert.ok(html.includes("not live product output"));
assert.ok(html.includes('href="#book-demo"'));
assert.ok(html.includes("open the booking calendar in a new tab"));
assert.ok(!html.includes('href="/demo/?source=church-translation'));
assert.ok(!html.includes('href="/solutions/church-translation"'));
const schemas = [
  ...html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  ),
].map((m) => JSON.parse(m[1]));
const faq = schemas.find((s) => s["@type"] === "FAQPage");
assert.equal(faq.mainEntity.length, 12);
assert.match(html, /90<\/strong> Voice Languages/);
assert.match(html, /200<\/strong> Live Caption Languages/);
assert.ok(!schemas.some((s) => s.aggregateRating || s.review));
const offer = schemas.find((s) => s["@type"] === "SoftwareApplication").offers;
assert.equal(offer.price, "39");
assert.equal(offer.priceCurrency, "USD");
assert.equal(offer.url, "https://www.exbabel.com/pricing/");
assert.ok(
  readFileSync("out/sitemap.xml", "utf8").includes(
    "https://www.exbabel.com/solutions/church-translation/",
  ),
);
for (const path of [
  "out/index.html",
  "out/blog/index.html",
  "out/blog/church-translation-system/index.html",
  "out/blog/church-interpreter-vs-ai-translation/index.html",
]) {
  assert.ok(
    readFileSync(path, "utf8").includes('href="/solutions/church-translation/"'),
    `${path} must link to the church page`,
  );
}
const sitemap = readFileSync("out/sitemap.xml", "utf8");
for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const { origin, pathname } = new URL(url);
  assert.equal(origin, "https://www.exbabel.com");
  assert.ok(pathname.endsWith("/"), url);
  const page = readFileSync("out" + pathname + "index.html", "utf8");
  assert.ok(page.includes('rel="canonical" href="' + url + '"'), url);
  assert.doesNotMatch(page, /(?:180\+|250\+|90\+|196)\s*(?:<\/strong>\s*)?(?:spoken |live |voice |caption )*languages/i, url);
}
for (const path of ["", "blog/", "blog/church-translation-system/"]) {
  const page = readFileSync("out/" + path + "index.html", "utf8");
  const headings = [...page.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(headings.length, 1, path);
  assert.ok(headings[0][1].length < 120, path);
  assert.match(page.split("<footer")[0], /<a\b[^>]*href="\/solutions\/church-translation\/"/, path);
}
assert.ok(readFileSync("out/pricing/index.html", "utf8").includes(
  "<title>Church Translation Pricing | Exbabel</title>",
));
console.log(
  "PASS: booking message origin/source, route normalization, static content, inline booking, metadata, schemas, sitemap, and inbound links",
);
