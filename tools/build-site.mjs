// Generates every HTML page of the site. Run: npm run generate (not "build", which Vercel would run without the tools folder)
// Page sections live in sections.mjs; service, blog and legal copy lives in content.json.
import fs from "node:fs";
import path from "node:path";
import * as S from "./sections.mjs";

const { DATA, SERVICES, NAME, PHONE, TEL, MAIL, ADDRESS, ROOT, esc, map, icon, bar } = S;
const SITE = "https://bnbmicrotechindia.com/";
const NAV = [["about", "About"], ["services", "Services"], ["growth", "Growth"], ["blog", "Blog"], ["contact", "Contact"]];
const SITEMAP_ENTRIES = [];
const TODAY = new Date().toISOString().slice(0, 10);

const ORG_LD = {
  "@type": "ElectronicsRepair",
  "@id": `${SITE}#organization`,
  name: NAME,
  alternateName: "BNB Micro Tech",
  url: SITE,
  logo: `${SITE}assets/images/bnb-crest-icon.png`,
  image: `${SITE}assets/images/og-cover.jpg`,
  telephone: PHONE,
  email: MAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No. 102, Vidyapati Building, Janjeerwala Square, New Palasia",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN",
  },
  areaServed: { "@type": "Country", name: "India" },
};

function buildJsonLd({ file, canonical, full, desc, ld }) {
  const graph = [];
  if (file === "index.html") {
    graph.push(ORG_LD);
    graph.push({
      "@type": "WebSite",
      "@id": `${SITE}#website`,
      url: SITE,
      name: NAME,
      publisher: { "@id": `${SITE}#organization` },
      inLanguage: "en-IN",
    });
  } else if (file === "contact/index.html") {
    graph.push(ORG_LD);
  }
  graph.push({
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: full,
    description: desc,
    isPartOf: { "@id": `${SITE}#website` },
    inLanguage: "en-IN",
  });
  const parts = file.replace(/index\.html$/, "").split("/").filter(Boolean);
  if (parts.length > 0) {
    const items = [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }];
    let acc = SITE;
    parts.forEach((seg, i) => {
      acc += `${seg}/`;
      items.push({
        "@type": "ListItem",
        position: i + 2,
        name: i === parts.length - 1 ? full.replace(/ \| BNB Micro Tech$/, "") : seg.replace(/-/g, " "),
        item: acc,
      });
    });
    graph.push({ "@type": "BreadcrumbList", itemListElement: items });
  }
  if (ld) graph.push(ld);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

function page({ file, title, desc, active = "", body, absolute = false, priority = "0.8", changefreq = "monthly", noindex = false, ld = null }) {
  const r = absolute ? "/" : "../".repeat(file.split("/").length - 1);
  const links = map(NAV, ([k, l]) => `<a href="${r}${k}/index.html"${k === active ? ' aria-current="page"' : ""}>${l}</a>`);
  const full = title === NAME ? `${NAME}: smartphone and laptop motherboard restoration` : `${title} | BNB Micro Tech`;
  const canonical = `${SITE}${file === "index.html" ? "" : file.replace(/index\.html$/, "")}`;
  const ogImage = `${SITE}assets/images/og-cover.jpg`;
  const ogAlt = "BNB Micro Tech India Private Limited — Component Lab";
  const robots = noindex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const ldScript = noindex ? "" : `\n<script type="application/ld+json">${buildJsonLd({ file, canonical, full, desc, ld })}</script>`;
  if (!noindex) SITEMAP_ENTRIES.push({ loc: canonical, priority, changefreq });
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#030a12">
<link rel="canonical" href="${esc(canonical)}">
<link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(NAME)}">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:secure_url" content="${ogImage}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${ogAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(full)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="twitter:image:alt" content="${ogAlt}">
<link rel="icon" type="image/png" href="${r}assets/images/bnb-crest-icon.png">
<link rel="apple-touch-icon" href="${r}assets/images/bnb-crest-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Montserrat:ital,wght@0,400..800;1,700&display=swap">
<link rel="stylesheet" href="${r}css/styles.css">${ldScript}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top__bar">
    <a class="brand" href="${r}index.html" aria-label="BNB Micro Tech home">
      <img src="${r}assets/images/bnb-eagle-nav.png" alt="" width="205" height="128">
      <span><b>BNB Micro Tech</b><small>India Private Limited</small></span>
    </a>
    <nav class="top__nav" id="nav" aria-label="Main">${links}<a class="btn btn--cyan" href="${r}contact/index.html#request">Send a repair job</a></nav>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><i></i><i></i></button>
  </div>
</header>
<main id="main">
${body(r)}
</main>
<footer class="foot">
  <div class="wrap foot__grid">
    <div class="foot__brand">
      <img src="${r}assets/images/bnb-eagle-crest.png" alt="BNB eagle crest" width="720" height="450" loading="lazy">
      <p>B2B chip-level electronics repair for mobile and laptop repair shops, dealers, service centres and refurbishers.</p>
    </div>
    <nav aria-label="Company"><h2>Company</h2>${links}<a href="${r}lab-benchmarks/index.html">Lab specifications</a></nav>
    <nav aria-label="Services"><h2>Services</h2>${map(SERVICES, (s) => `<a href="${r}services/${s.slug}/index.html">${esc(s.title)}</a>`)}</nav>
    <div><h2>Contact</h2><a href="${TEL}">${PHONE}</a><a href="mailto:${MAIL}">${MAIL}</a><p>${ADDRESS}</p></div>
  </div>
  <div class="wrap foot__end"><span>© 2026 ${NAME}</span><span><a href="${r}legal-pages/privacy-policy/index.html">Privacy policy</a><a href="${r}legal-pages/terms-conditions/index.html">Terms and conditions</a></span></div>
</footer>
<a class="wa-float" href="https://wa.me/919755526456?text=Hi%20BNB%20Micro%20Tech%2C%20I%20would%20like%20to%20enquire%20about%20a%20repair%20job." target="_blank" rel="noopener" aria-label="Chat with BNB Micro Tech on WhatsApp" title="Chat on WhatsApp">
  <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75a12.76 12.76 0 0 0 6.24 1.63h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.75-9.05a12.72 12.72 0 0 0-9.05-3.73zm7.44 18.2c-.31.88-1.82 1.68-2.53 1.79-.65.1-1.47.14-2.37-.15-.55-.17-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.25-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.02-.48h.73c.23 0 .55-.09.86.66.31.76 1.08 2.63 1.17 2.82.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.4-.17.78.22.38.98 1.61 2.1 2.61 1.44 1.28 2.66 1.68 3.04 1.87.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.31.86-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.28.73.44.09.16.09.92-.22 1.8z"/></svg>
</a>
<script src="${r}js/main.js" defer></script>
</body>
</html>
`;
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log("built", file);
}

page({
  file: "index.html", title: NAME, priority: "1.0", changefreq: "weekly",
  desc: "India's B2B chip-level electronics repair partner: precision diagnostics, IC replacement, BGA reballing and motherboard restoration under 45X stereo microscopy.",
  body: (r) => S.hero(r) + S.about(r) + S.vision(r) + S.challenges() + S.solution() + S.offering(r) + S.apart() + S.market(r, true) + S.closing(r),
});

page({
  file: "about/index.html", active: "about", title: "About us",
  desc: "Who we are, our vision, mission and values, and the directors of BNB Micro Tech India Private Limited.",
  body: (r) => S.pageHead("The repair bench behind India’s repair shops", "A specialized B2B chip-level electronics repair company in Indore, Madhya Pradesh.") + S.about(r) + S.vision(r) + S.landscape() + S.visionaries(r) + S.closing(r),
});

page({
  file: "growth/index.html", active: "growth", title: "Growth plan",
  desc: "Market opportunity, revenue model, phase-wise strategy and fund ask for BNB Micro Tech India Private Limited.",
  body: (r) => S.pageHead("Building India’s trusted B2B chip-level repair network", "Our market, revenue model, expansion phases and planned use of funds.") + S.market(r) + S.revenue() + S.strategy() + S.phases() + S.scale() + S.funds() + S.closing(r),
});

page({
  file: "services/index.html", active: "services", title: "Services", priority: "0.9", changefreq: "weekly",
  desc: "Six chip-level repair services: IC replacement, dual-layer splitting, ultrasonic water damage recovery, OLED and TrueTone, BMS micro-weld and chip-off forensics.",
  body: (r) => S.offering(r, "h1") + S.solution() + S.closing(r),
});

const SPEC_LABEL = { TURNAROUND: "Turnaround", "BENCH OPTICS": "Bench equipment", DISCIPLINE: "Discipline", "QUALITY CONTROL": "Quality control" };
const BENCH = {
  "45X STEREO ZOOM": "45X stereo zoom", "HEATED INTERPOSER JIG": "Heated interposer jig", "45X TRACE INSPECTION": "45X trace inspection",
  "EEPROM PROGRAMMER": "EEPROM programmer", "PULSE SPOT-WELDER": "Pulse spot-welder", "BGA SOCKET READER": "BGA socket reader",
};
for (const s of SERVICES) {
  page({
    file: `services/${s.slug}/index.html`, active: "services", title: s.title, desc: s.desc, priority: "0.9",
    ld: {
      "@type": "Service",
      name: s.title,
      serviceType: s.title,
      description: s.desc,
      provider: { "@id": `${SITE}#organization` },
      areaServed: { "@type": "Country", name: "India" },
      image: `${SITE}assets/images/${s.img}`,
    },
    body: (r) => `<section class="cover cover--split"><div class="wrap split split--mid">
  <div><p class="kind">${icon(s.icon)}${esc(s.cat)}</p><h1>${esc(s.title)}</h1><p class="lead">${esc(s.desc)}</p><div class="row"><a class="btn btn--cyan" href="${r}contact/index.html?service=${s.slug}#request">Book this service</a><a class="btn btn--line" href="${r}lab-benchmarks/index.html">Lab specifications</a></div></div>
  <img class="framed" src="${r}assets/images/${s.img}" alt="${esc(s.title)} on the bench" width="1200" height="900">
</div></section>
<section class="slate slim"><div class="wrap"><dl class="specs">${map(Object.entries(s.spec), ([k, v]) => `<div><dt>${SPEC_LABEL[k]}</dt><dd>${k === "TURNAROUND" ? s.time : BENCH[v] || v}</dd></div>`)}</dl></div></section>
<section class="white"><div class="wrap">${bar(s.h[0])}<div class="split"><div class="prose">${map(s.p, (p) => `<p>${p}</p>`)}</div><div><h3 class="red">${s.h[1]}</h3><ul class="steps">${map(s.li, (x) => `<li>${x.replace(/ —<\/strong>/, "</strong>")}</li>`)}</ul></div></div></div></section>
<section class="cover"><div class="wrap">${bar("Related services")}<div class="offers offers--2">${map(s.rel, (slug) => S.offerCard(r, SERVICES.find((x) => x.slug === slug)))}</div></div></section>
${S.closing(r)}`,
  });
}

page({
  file: "lab-benchmarks/index.html", title: "Lab specifications",
  desc: "45X stereo bench equipment, supported devices and target turnaround times at the BNB Micro Tech component lab in Indore.",
  body: (r) => `<section class="cover cover--split"><div class="wrap split split--mid"><div><h1>45X component lab</h1><p class="lead">The bench equipment, supported devices and target turnaround times at our Indore lab.</p><div class="row"><a class="btn btn--cyan" href="${r}contact/index.html#request">Send a repair job</a></div></div><img class="framed" src="${r}assets/images/lab-wide.webp" alt="Component lab with microscope benches" width="1600" height="667"></div></section>
<section class="slate"><div class="wrap">${bar("On the bench")}<div class="ticks">${map([
    ["Stereo magnification", "45X continuous trinocular optics for micro-soldering and inspection."],
    ["Thermal imaging", "High-resolution infrared camera for locating motherboard faults."],
    ["Rework and preheating", "Closed-loop BGA stations and dual-layer interposer fixtures."],
    ["Smartphones and tablets", "iPhone, Samsung, Xiaomi, OPPO, Vivo and iPad."],
    ["Computers and smart gear", "Laptop and MacBook logic boards, and smart devices."],
    ["IC families", "CPU, RAM, UFS/NAND, Hydra/Tristar, PMIC and baseband."],
  ], ([t, d]) => `<article><h3>${t}</h3><p>${d}</p></article>`)}</div></div></section>
<section class="white"><div class="wrap">${bar("Target turnaround")}<table class="grid-table"><thead><tr><th>Service</th><th>Turnaround</th><th>Discipline</th></tr></thead><tbody>${map(SERVICES, (s) => `<tr><td><a href="${r}services/${s.slug}/index.html">${esc(s.title)}</a></td><td>${s.time}</td><td>${s.spec.DISCIPLINE}</td></tr>`)}</tbody></table><p class="note">Times start once the board is checked in at the lab and the quotation is approved.</p></div></section>
${S.closing(r)}`,
});

page({
  file: "blog/index.html", active: "blog", title: "Blog",
  desc: "Notes from the 45X bench on interposer reballing, short-circuit isolation, water damage and B2B repair in India.",
  body: (r) => S.pageHead("Notes from the 45X bench", "Board-level guides on interposer reballing, short-circuit isolation, water damage and B2B repair.") + `<section class="white"><div class="wrap posts">${map(DATA.posts, (p) => S.postCard(r, p, "h2"))}</div></section>` + S.closing(r),
});

for (const p of DATA.posts) {
  page({
    file: `blog/${p.slug}/index.html`, active: "blog", title: p.title, desc: p.desc, priority: "0.7",
    ld: {
      "@type": "BlogPosting",
      headline: p.title,
      description: p.desc,
      image: `${SITE}assets/images/${p.img}`,
      author: { "@id": `${SITE}#organization` },
      publisher: { "@id": `${SITE}#organization` },
    },
    body: (r) => S.pageHead(esc(p.title), esc(p.desc), `<p class="meta">${esc(p.cat)}, ${p.date}</p>`) + `
<section class="white"><article class="wrap prose prose--article"><img src="${r}assets/images/${p.img}" alt="" width="1200" height="900">${p.body}</article></section>
<section class="grey"><div class="wrap">${bar("More from the bench")}<div class="posts">${map(DATA.posts.filter((x) => x !== p).slice(0, 3), (x) => S.postCard(r, x))}</div></div></section>
${S.closing(r)}`,
  });
}

page({
  file: "contact/index.html", active: "contact", title: "Contact", priority: "0.9",
  desc: `Send a board or ask for partner pricing. Call ${PHONE} or email ${MAIL}.`,
  body: () => `<section class="grey closing"><div class="wrap"><div class="closing__photo"><img src="../assets/images/contact-shield.webp" alt="" width="1800" height="847"><div class="closing__card"><h1>Contact us</h1><p>Send a board, ask for partner pricing, or talk through a fault with our bench.</p></div></div>${S.contactRow()}</div></section>
<section class="slate" id="request"><div class="wrap split">
  <div>${bar("Send a repair job")}<p>Fill in the form and choose WhatsApp or email. Your message opens ready to send, with these details filled in.</p>
  <ol class="how"><li>Tell us the device and the fault.</li><li>We confirm how to get the board to our Indore lab.</li><li>We diagnose it and share a quotation with you.</li><li>We repair it, test it and send it back.</li></ol></div>
  <form class="form" data-request>
    <label>Your name<input name="name" autocomplete="name" required></label>
    <label>Shop or company<input name="shop" autocomplete="organization" required></label>
    <label>Phone number<input name="phone" type="tel" autocomplete="tel" required></label>
    <label>Device and model<input name="device" placeholder="Example: iPhone 13" required></label>
    <label class="wide">Service<select name="service"><option value="">Not sure yet</option>${map(SERVICES, (s) => `<option data-slug="${s.slug}">${esc(s.title)}</option>`)}<option>B2B volume contract</option></select></label>
    <label class="wide">What is wrong with it?<textarea name="fault" rows="4" placeholder="Symptoms, earlier repair attempts, number of devices"></textarea></label>
    <div class="row wide"><button class="btn btn--cyan" value="whatsapp">Send on WhatsApp</button><button class="btn btn--line" value="email">Send by email</button></div>
    <p class="wide form__status" role="status" data-status></p>
  </form>
</div></section>`,
});

for (const l of DATA.legal) {
  page({
    file: `legal-pages/${l.slug}/index.html`, title: l.title, desc: l.desc, priority: "0.3", changefreq: "yearly",
    body: () => S.pageHead(esc(l.title), `${NAME}, Indore, Madhya Pradesh`) + `<section class="white"><div class="wrap prose prose--article">${l.body}</div></section>`,
  });
}

page({
  file: "404.html", title: "Page not found", desc: "This page does not exist.", absolute: true, noindex: true,
  body: () => S.pageHead("We couldn’t find that page", "The link may be old or mistyped. Start again from the home page or look through our services.", `<div class="row"><a class="btn btn--cyan" href="/index.html">Go to home</a><a class="btn btn--line" href="/services/index.html">See our services</a></div>`),
});

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_ENTRIES.map((u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml);
console.log("built sitemap.xml");

const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE}sitemap.xml
`;
fs.writeFileSync(path.join(ROOT, "robots.txt"), robotsTxt);
console.log("built robots.txt");
