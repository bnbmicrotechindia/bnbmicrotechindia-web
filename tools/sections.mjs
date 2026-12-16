// Page sections. Each one follows a slide of the company presentation.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/content.json"), "utf8"));
export const NAME = "BNB Micro Tech India Private Limited";
export const PHONE = "+91 9755526456";
export const TEL = "tel:+919755526456";
export const MAIL = "bnbmicrotechindia@gmail.com";
export const ADDRESS = "Office No. 102, Vidyapati Building, Janjeerwala Square, New Palasia, Indore, Madhya Pradesh";

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const map = (list, fn) => list.map(fn).join("");

const ICONS = {
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.3"/><path d="M12 2.8v2.9M12 18.3v2.9M2.8 12h2.9M18.3 12h2.9M5.5 5.5l2 2M16.5 16.5l2 2M18.5 5.5l-2 2M7.5 16.5l-2 2"/>',
  scope: '<path d="M10 3.2l3.6 1.5-3.3 8.2-3.6-1.5zM8.3 12.2l-.8 2M12.8 7.2a6.6 6.6 0 0 1 1.7 12.6M4.5 20.8h15M5 17h7"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 6V3M12 6V3M15 6V3M9 21v-3M12 21v-3M15 21v-3M6 9H3M6 12H3M6 15H3M21 9h-3M21 12h-3M21 15h-3"/>',
  laptop: '<rect x="4.5" y="5" width="15" height="10.5" rx="1.2"/><path d="M2.5 19h19l-2-3.5h-15z"/>',
  tablet: '<rect x="5" y="2.8" width="14" height="18.4" rx="2"/><path d="M11 18.3h2"/>',
  watch: '<rect x="6.5" y="7" width="11" height="10" rx="2.5"/><path d="M8.5 7l.8-4h5.4l.8 4M8.5 17l.8 4h5.4l.8-4M12 10v2.2l1.5 1"/>',
  layers: '<path d="M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5"/>',
  drop: '<path d="M12 3c3.6 4.3 6 7.4 6 10.8a6 6 0 0 1-12 0C6 10.4 8.4 7.3 12 3z"/><path d="M9 14a3 3 0 0 0 2.6 2.9"/>',
  battery: '<rect x="7" y="5" width="10" height="16" rx="1.8"/><path d="M10 5V2.8h4V5M12.6 9l-2.2 4h3.2l-2.2 4"/>',
  data: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.7"/><path d="M4.5 5.5v13c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7v-13M4.5 12c0 1.5 3.4 2.7 7.5 2.7s7.5-1.2 7.5-2.7"/>',
  clock: '<circle cx="12" cy="13" r="8"/><path d="M12 8.5V13l3 1.8M9.5 2.5h5M12 2.5V5"/>',
  call: '<path d="M6 3h3.5l1.7 4.6-2.3 1.7a12 12 0 0 0 5.8 5.8l1.7-2.3L21 14.5V18a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
  pin: '<path d="M12 21.5c4.5-4.8 7-8.3 7-11.5a7 7 0 0 0-14 0c0 3.2 2.5 6.7 7 11.5z"/><circle cx="12" cy="10" r="2.6"/>',
  tech: '<circle cx="12" cy="7" r="3.5"/><path d="M7.5 6h9M4.5 21v-2.5A5.5 5.5 0 0 1 10 13h4a5.5 5.5 0 0 1 5.5 5.5V21M9 21v-3.5h6V21"/>',
  shop: '<path d="M4 10v10.5h16V10M3 9l2-5.5h14L21 9a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM9.5 20.5V15h5v5.5"/>',
  bulb: '<path d="M9 17.5c0-2.3-3-3.5-3-7.5a6 6 0 0 1 12 0c0 4-3 5.2-3 7.5zM9.5 20.5h5"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
};
// Keeps hyphenated words such as "chip-level" on one line in headings.
const nb = (t) => t.replace(/[\w/]+(?:-\w+)+/g, (w) => `<span class="nb">${w}</span>`);
export const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
export const bar = (t) => `<h2 class="bar">${t}</h2>`;

const SERVICE_META = {
  "advanced-ic-replacement": ["Component R&D", "chip"],
  "dual-layer-motherboard-splitting": ["Logic board level", "layers"],
  "ultrasonic-water-damage-bath": ["Cavitation recovery", "drop"],
  "original-oled-and-truetone": ["Display optics", "phone"],
  "battery-and-bms-micro-weld": ["Energy architecture", "battery"],
  "emergency-chip-off-forensics": ["Data extraction", "data"],
};
const tidyTime = (t) => t.replace(/ - /g, "–").replace("Mins", "mins").replace("Hours", "hours").replace("Same-Day", "Same day");
export const SERVICES = DATA.services.map((s) => ({ ...s, cat: SERVICE_META[s.slug][0], icon: SERVICE_META[s.slug][1], time: tidyTime(s.spec.TURNAROUND) }));

const DEVICES = [["phone", "iPhone"], ["phone", "Samsung"], ["phone", "Xiaomi"], ["phone", "OPPO"], ["phone", "Vivo"], ["laptop", "Laptop"], ["laptop", "MacBook"], ["tablet", "iPad"], ["watch", "Smart devices"]];
const dock = () => `<ul class="dock" aria-label="Devices we repair">${map(DEVICES, ([i, n]) => `<li>${icon(i)}${n}</li>`)}</ul>`;
const plain = (list) => map(list, ([t, d]) => `<article><h3><span>${nb(t)}</span></h3><p>${d}</p></article>`);

export const pageHead = (title, lead, extra = "") => `<section class="cover cover--page"><div class="wrap"><h1>${title}</h1><p class="lead">${lead}</p>${extra}</div></section>`;

// Slide 1 — Scroll-scrubbed hardware teardown hero (powered by video.mp4 frame sequence)
export const hero = (r) => `<section class="hero-scrub" data-hero-scrub data-frames-base="${r}assets/frames/frame_" data-frame-count="96">
  <div class="hero-scrub__sticky">
    <canvas class="hero-scrub__canvas" data-hero-canvas aria-hidden="true"></canvas>
    <div class="wrap hero-scrub__wrap">
      <div class="hero-stage is-active" data-hero-stage="0">
        <ul class="strip">${map([["phone", "Teardown", "solutions"], ["gear", "Diagnostics", "& repair"], ["scope", "Bench: 45X", "stereo"], ["chip", "IC replacement", "& reballing"], ["laptop", "Smart devices", "service"]], ([i, a, b]) => `<li>${icon(i)}<span><b>${esc(a)}</b>${esc(b)}</span></li>`)}</ul>
        <h1>Smartphone &amp; laptop <span>motherboard restoration</span></h1>
        <p class="cover__sub">Precision mobile repair. Advanced IC replacement.</p>
        <p class="lead">Surgical board-level diagnostics and BGA reballing for smartphones, laptops, MacBooks, iPads and smart devices.</p>
        <div class="row"><a class="btn btn--cyan" href="${r}contact/index.html#request">Send a repair job</a><a class="btn btn--line" href="${r}services/index.html">See our services</a></div>
        ${dock()}
        <p class="hero-scrub__cue">&#8595; Scroll to explode hardware</p>
      </div>

      <div class="hero-stage" data-hero-stage="1" aria-hidden="true">
        <span class="hero-stage__tag">Stage 01 // Structural separation</span>
        <h2>Microscopic Architecture <span>Uncoupled.</span></h2>
        <p class="lead">Cleanroom disengagement of the unibody chassis, thermal shields, OLED optics, and camera modules to isolate the core dual-layer logic board.</p>
        <div class="hero-stage__specs">
          <span>Torque: 0.15 N&middot;m</span>
          <span>ESD Class 0</span>
          <span>Isolation: 100%</span>
        </div>
      </div>

      <div class="hero-stage" data-hero-stage="2" aria-hidden="true">
        <span class="hero-stage__tag">Stage 02 // BGA &amp; IC matrix</span>
        <h2>Component-Level <span>Precision R&amp;D.</span></h2>
        <p class="lead">From Hydra &amp; Tristar charging ICs to PMIC power rails and 5G baseband modems&mdash;diagnosed under 45X stereo optics with 0.01mm jumper precision.</p>
        <div class="hero-stage__specs">
          <span>Optics: 45X Stereo</span>
          <span>VDD_MAIN Traced</span>
          <span>BGA Stencil Reball</span>
        </div>
      </div>

      <div class="hero-stage" data-hero-stage="3" aria-hidden="true">
        <span class="hero-stage__tag">Stage 03 // Restoration complete</span>
        <h2>Board Restored <span>To Factory Spec.</span></h2>
        <p class="lead">Verified DC current draw, TrueTone EEPROM calibration, and OEM-grade BMS telemetry before dispatch from our Indore component lab.</p>
        <div class="row"><a class="btn btn--cyan" href="${r}contact/index.html#request">Send a repair job</a><a class="btn btn--line" href="${r}services/index.html">Explore 6 offerings</a></div>
      </div>
    </div>
    <div class="hero-scrub__progress" aria-hidden="true"><div class="hero-scrub__bar" data-hero-progress></div></div>
  </div>
</section>`;

// Slide 2
export const about = (r) => `<section class="navy"><div class="wrap split split--mid">
  <div class="about__art"><h2><em>About</em> BNB Micro Tech India Private Limited</h2><img src="${r}assets/images/about-iso.webp" alt="Illustration of technicians repairing a phone motherboard" width="1100" height="679" loading="lazy"></div>
  <div>
    <h3>Who we are</h3>
    <p><b>BNB Micro Tech India Private Limited</b> is a specialized B2B chip-level electronics repair company focused on advanced diagnostics and motherboard restoration. We support mobile and laptop repair shops, dealers, service centres and refurbishers with precision repair capabilities. Our mission is to help repair businesses recover complex devices, retain customers, and generate additional revenue.</p>
    <h3>What we do</h3>
    <ul class="dots">${map(["Chip-level CPU, RAM, ROM & IC reballing", "Smartphone & laptop motherboard diagnostics", "Short-circuit tracing and motherboard restoration", "Advanced IC replacement and BGA micro-soldering", "Water-damage and corrosion recovery", "MacBook, iPad and smart-device board repair", "Emergency data recovery and chip-level diagnostics", "B2B repair outsourcing for local repair shops and service centres"], (x) => `<li>${esc(x)}</li>`)}</ul>
  </div>
</div></section>`;

// Slide 3
export const vision = (r) => `<section class="navy vision"><div class="wrap">
  ${bar("Vision, mission &amp; values")}
  <div class="vision__grid">
    <img src="${r}assets/images/tablet-analytics.webp" alt="Reviewing repair performance charts on a tablet" width="1000" height="703" loading="lazy">
    <figure class="v1"><figcaption>Vision</figcaption><p>“To become India’s trusted B2B partner for advanced chip-level electronics repair and motherboard restoration.”</p></figure>
    <figure class="v2"><figcaption>Mission</figcaption><p>“To empower repair businesses with precision diagnostics, expert repair capabilities, faster turnaround, and reliable technical support.”</p></figure>
    <figure class="v3"><figcaption>Values</figcaption><p>Precision • Innovation • Quality • Integrity • Partnership</p></figure>
  </div>
</div></section>`;

// Slide 4
export const challenges = () => `<section class="slate"><div class="wrap">
  ${bar("The challenges <span>| Electronics repair industry challenges in India</span>")}
  <p class="quote">“Growing device complexity and rising repair demand are creating opportunities, but limited chip-level expertise, high equipment costs, and complex motherboard failures remain major challenges.”</p>
  <div class="cards4">${map([
    ["tech", "Chip-level expertise gap", "Many local repair shops lack specialized technicians for CPU, IC, BGA and motherboard-level repairs."],
    ["scope", "High equipment costs", "Advanced microscopes, BGA stations, thermal cameras and diagnostic tools require significant investment."],
    ["chip", "Complex motherboard failures", "Multilayer boards, short circuits, water damage and IC failures require specialized diagnostics and precision repair."],
    ["shop", "Customer &amp; revenue loss", "Shops often reject complex jobs or send them elsewhere, resulting in lost customers, revenue and business opportunities."],
  ], ([i, t, d]) => `<article class="outline">${icon(i)}<h3>${t}</h3><p>${d}</p></article>`)}</div>
</div></section>`;

// Slide 5
export const solution = () => `<section class="slate"><div class="wrap">
  ${bar("Our solution")}
  <div class="ticks">${plain([
    ["Chip-level repair", "CPU, RAM, ROM, IC replacement and BGA reballing for complex device faults."],
    ["Advanced diagnostics", "Precision fault detection, short-circuit tracing and component-level testing."],
    ["Motherboard restoration", "Dual-layer board repair, pad reconstruction, jumper routing and water-damage recovery."],
    ["B2B repair outsourcing", "Helping repair shops handle complex jobs without building their own advanced lab."],
    ["Specialized equipment", "45X stereo microscopy, thermal diagnostics and precision microsoldering capabilities."],
    ["Multi-device solutions", "Smartphone, laptop, MacBook, iPad and smart-device motherboard repairs."],
    ["Quality control", "Functional testing and quality checks before returning every completed repair."],
    ["Fast turnaround", "Structured triage and repair workflows for faster B2B job completion."],
    ["Partner-centric service", "Reliable technical support that helps partners retain customers and increase revenue."],
  ])}</div>
</div></section>`;

// Slide 6
export const offerCard = (r, s) => `<a class="offer" href="${r}services/${s.slug}/index.html">
  <img src="${r}assets/images/${s.img}" alt="" width="1200" height="900" loading="lazy">
  <div class="offer__head">${icon(s.icon)}<h3><small>${esc(s.cat)}</small>${nb(esc(s.title))}</h3></div>
  <p>${esc(s.desc)}</p>
  <div class="offer__foot"><span>${icon("clock")}${s.time}</span><span class="offer__go">Inspect ${icon("arrow")}</span></div>
</a>`;
export const offering = (r, tag = "h2") => `<section class="cover offering">
  <img class="cover__photo" src="${r}assets/images/hero.webp" alt="" width="1672" height="941"${tag === "h1" ? "" : ' loading="lazy"'}>
  <div class="wrap">
    <${tag} class="offering__title">Our <span>offering</span></${tag}>
    <p class="lead">Complete chip-level solutions for mobile, laptop and smart devices.</p>
    <div class="offers">${map(SERVICES, (s) => offerCard(r, s))}</div>
    ${dock()}
  </div>
</section>`;

// Slide 7
export const apart = () => `<section class="apart"><div class="wrap">
  ${bar("What sets us apart")}
  <div class="apart__grid">${plain([
    ["B2B-first repair model", "We work as an extended technical bench for repair shops, dealers and service centres."],
    ["True chip-level expertise", "We handle IC replacement, BGA reballing, CPU/RAM/ROM work and complex motherboard faults."],
    ["Advanced precision equipment", "45X stereo microscopy and specialized diagnostics enable accurate component-level repairs."],
    ["Multi-device capability", "We support smartphones, laptops, MacBooks, iPads and other smart devices under one technical platform."],
    ["Revenue-enhancing partnership", "We help repair businesses recover complex jobs, retain customers and generate additional repair revenue."],
  ])}</div>
</div></section>`;

// Slide 8
export const market = (r, teaser = false) => `<section class="white"><div class="wrap split split--mid">
  <div>${bar("Market opportunity")}
    <div class="bubbles" role="img" aria-label="Total market 22,200 crore rupees, serviceable market 14,250 crore, initial target 50 crore"><div class="b1">TAM<b>₹22,200 Cr</b></div><div class="b3">SOM<b>₹50 Cr*</b></div><div class="b2">SAM<b>₹14,250 Cr</b></div></div>
  </div>
  <div>
    <table class="grid-table"><thead><tr><th>Market</th><th>Size</th><th>Addressable opportunity</th></tr></thead><tbody>
      <tr><td>TAM</td><td>₹22,200 Cr</td><td>India consumer electronics repair &amp; maintenance market</td></tr>
      <tr><td>SAM</td><td>₹14,250 Cr</td><td>Personal devices: smartphones, tablets &amp; PCs</td></tr>
      <tr><td>SOM</td><td>₹50 Cr*</td><td>Initial B2B chip-level repair &amp; motherboard restoration target</td></tr>
    </tbody></table>
    ${teaser ? `<a class="btn btn--navy" href="${r}growth/index.html">See our growth plan</a>` : `<ul class="dots"><li>India’s consumer electronics repair &amp; maintenance market generated approximately US$2.68 billion in 2025, equivalent to approximately ₹22,200 Cr at an illustrative ₹83/US$ conversion.</li><li>Personal devices accounted for 64.14% of India’s repair &amp; maintenance market in 2025, giving an estimated addressable segment of approximately ₹14,250 Cr.</li><li>India’s smartphone market shipped approximately 152 million units in 2025, creating a large installed base requiring repair and refurbishment services.</li></ul>`}
    <p class="note">*Company target. Circles are illustrative and not drawn to scale.</p>
  </div>
</div></section>`;

const tiles = (list, c = "") => `<div class="cards4">${map(list, ([t, d]) => `<article class="tile ${c}"><h3>${nb(t)}</h3><p>${d}</p></article>`)}</div>`;

// Slide 9
export const revenue = () => `<section class="white"><div class="wrap">
  ${bar("Revenue model")}
  ${tiles([
    ["Per-job repair charges", "Charge per completed repair for IC replacement, BGA reballing and motherboard restoration."],
    ["B2B volume contracts", "Generate recurring revenue through high-volume repair shops, service centres and refurbishers with preferred pricing."],
    ["Diagnostic &amp; inspection fees", "Charge for advanced diagnostics, fault tracing and non-repairable device assessments."],
    ["Training &amp; technical services", "Generate additional revenue through chip-level repair training, technician workshops and specialized technical support."],
  ])}
</div></section>
<section class="slate slim"><div class="wrap split split--mid"><h3 class="big">Diversified revenue through</h3><p class="big">Chip-level repairs | B2B contracts | Diagnostics | Refurbishment partnerships | Training &amp; technical services</p></div></section>
<section class="white pull"><div class="wrap"><p>“Building recurring B2B revenue by becoming the specialized technical repair bench behind India’s repair businesses.”</p></div></section>`;

// Slide 10
export const strategy = () => `<section class="grey"><div class="wrap">
  ${bar("Strategic approach to market leadership")}
  <div class="panel"><h3>Building India’s trusted B2B chip-level repair network</h3><p>“Empowering repair businesses with advanced diagnostics, precision motherboard restoration and reliable technical support without the need for heavy in-house infrastructure.”</p><p>“Building long-term leadership through technical excellence, faster turnaround, strong B2B partnerships and scalable repair infrastructure.”</p></div>
  ${tiles([
    ["B2B partner-centric growth", "Build strong relationships with mobile shops, laptop repairers, dealers, service centres and refurbishers."],
    ["Precision &amp; quality excellence", "Standardize diagnostics, microsoldering, IC replacement, testing and quality-control processes."],
    ["Technology-driven operations", "Use digital job tracking, repair documentation, diagnostics and partner communication to improve efficiency."],
    ["Scalable national expansion", "Expand from key electronics markets into major Indian cities through regional collection points and specialized repair labs."],
  ], "tile--white")}
</div></section>`;

// Slide 11
export const phases = () => `<section class="slate"><div class="wrap">
  ${bar("Phase-wise product &amp; growth strategy")}
  <div class="phases">${map([
    ["Foundation &amp; technical excellence", ["Standardize repair processes", "Build quality-control systems", "Establish B2B partner trust"], "Establish BNB Micro Tech as a reliable specialist for complex chip-level repairs and motherboard restoration."],
    ["Regional expansion", ["Target major electronics markets", "Acquire high-volume B2B partners", "Build technician &amp; logistics network"], "Expand across key Indian repair hubs and become a trusted outsourced technical bench for repair businesses."],
    ["Pan-India scale-up", ["Multi-city repair network", "Digital B2B repair platform", "Long-term service contracts"], "Build BNB Micro Tech into a scalable Pan-India B2B electronics repair and motherboard restoration network."],
  ], ([t, l, o]) => `<article><h3>${t}</h3><ul>${map(l, (x) => `<li>${x}</li>`)}</ul><svg class="fat" viewBox="0 0 52 52" aria-hidden="true"><path d="M0 15h26V0l26 26-26 26V37H0z"/></svg><p><b>Outcome:</b> ${o}</p></article>`)}</div>
</div></section>`;

// Slide 12
export const landscape = () => `<section class="white"><div class="wrap">
  ${bar("Competitive landscape")}
  <div class="split">
    <div class="rivals">
      <h3>Competitors</h3>
      <ul class="dots"><li>Local mobile &amp; laptop repair shops</li><li>Independent chip-level repair technicians</li><li>Authorized service centres</li><li>Refurbishment &amp; electronics repair companies</li><li>Multi-brand electronics service providers</li></ul>
      <h3>Key industry challenges</h3>
      <ul class="dots"><li><b>Limited expertise:</b> many local shops lack advanced chip-level repair capabilities.</li><li><b>High equipment cost:</b> specialized microscopes, BGA stations and diagnostic tools require significant investment.</li><li><b>Complex repairs:</b> multilayer boards, IC failures, short circuits and water damage require specialized skills.</li><li><b>Turnaround time:</b> complex jobs may need to be outsourced, increasing customer waiting time.</li><li><b>Customer retention:</b> unrepairable or rejected jobs can result in lost customers and revenue.</li></ul>
    </div>
    <div class="rivals"><h3>Our edge</h3><ul class="edge"><li>B2B repair-partner model</li><li>Advanced chip-level expertise</li><li>45X precision diagnostics</li><li>Multi-device repair capability</li><li>Partner-focused quality &amp; turnaround</li></ul></div>
  </div>
</div></section>`;

// Slide 13
export const scale = () => `<section class="white"><div class="wrap">
  ${bar("Aim to scale up")}
  <div class="climb">
    <svg viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 396L10 356 30 276 50 196 70 116 90 36 100 0"/></svg>
    <ol>${map([
      ["Expand B2B partner network", "Onboard more mobile, laptop repair shops and service centres across India."],
      ["Multi-city expansion", "Establish operations and collection points in major electronics repair markets."],
      ["Build advanced repair labs", "Invest in precision equipment, skilled technicians and specialized repair capabilities."],
      ["Launch digital B2B platform", "Enable online booking, quotations, job tracking and repair status updates."],
      ["Become a Pan-India repair network", "Build a scalable ecosystem connecting repair businesses with centralized chip-level expertise."],
    ], ([t, d], i) => `<li style="--lift:${4 - i}"><span class="orb">${icon("bulb")}</span><div><b>Phase ${i + 1}</b><h3>${nb(t)}</h3><p>${d}</p></div></li>`)}</ol>
  </div>
</div></section>`;

// Slide 14
export const funds = () => `<section class="grey"><div class="wrap">
  ${bar("Fund ask")}
  <table class="funds"><thead><tr><th>Use of funds</th><th>Share</th><th>Purpose</th></tr></thead><tbody>${map([
    ["Advanced equipment &amp; lab setup", 35, "Microscopes, BGA and diagnostic equipment", "#efb366"],
    ["Technician hiring &amp; training", 20, "Skilled chip-level repair team", "#4a7dfa"],
    ["B2B marketing &amp; partner acquisition", 15, "Onboard repair shops and service centres", "#e873c1"],
    ["Technology &amp; digital platform", 15, "Job tracking, booking and partner portal", "#ab8af5"],
    ["Inventory &amp; working capital", 10, "ICs, components and operating expenses", "#f7d04a"],
    ["Logistics &amp; contingency", 5, "Secure device movement and unforeseen costs", "#f0727f"],
  ], ([t, p, d, c]) => `<tr><th scope="row">${t}</th><td><span class="meter"><i style="width:${((p / 35) * 100).toFixed(1)}%;background:${c}"></i></span><b>${p}%</b></td><td>${d}</td></tr>`)}</tbody><tfoot><tr><th scope="row">Total</th><td><b>100%</b></td><td>Scale B2B repair operations</td></tr></tfoot></table>
</div></section>`;

// Slide 15
export const visionaries = (r) => `<section class="slate people"><div class="wrap">
  ${bar("Meet our visionaries")}
  <div class="people__list">${map([
    ["BS", "Bhoop Singh Shrivas", "Bhoop Singh Shrivas is a Director of BNB Micro Tech India Private Limited, contributing to the company’s strategic direction, business development and operational growth, with a focus on strengthening the company’s B2B repair ecosystem and supporting its expansion in the chip-level electronics repair market."],
    ["AK", "Avdhesh Kumar Shrivas", "Avdhesh Kumar Shrivas is a Director of BNB Micro Tech India Private Limited, supporting the company’s strategic planning, technical-business development and long-term expansion, with a focus on building a scalable B2B repair network and strengthening the company’s specialized electronics repair capabilities."],
  ], ([i, n, d]) => `<article><span class="avatar" aria-hidden="true">${i}</span><div><h3>${n}</h3><b>Director</b><p>${d}</p></div></article>`)}</div>
  <div class="people__art" aria-hidden="true"><img class="sky" src="${r}assets/images/skyline.webp" alt="" width="1400" height="380" loading="lazy"><img class="team" src="${r}assets/images/team.webp" alt="" width="800" height="717" loading="lazy"></div>
</div></section>`;

// Slide 16
const MAP_URL = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent("Office No. 102, Vidyapati Building, Janjeerwala Square, New Palasia, Indore, Madhya Pradesh")}`;
export const contactRow = () => `<ul class="reach"><li>${icon("call")}<a href="${TEL}">${PHONE}</a></li><li>${icon("mail")}<a href="mailto:${MAIL}">${MAIL}</a></li><li>${icon("pin")}<a href="${MAP_URL}" target="_blank" rel="noopener">${ADDRESS}</a></li></ul>`;
export const closing = (r) => `<section class="grey closing"><div class="wrap">
  <div class="closing__photo"><img src="${r}assets/images/contact-shield.webp" alt="" width="1800" height="847" loading="lazy"><div class="closing__card"><h2>Have a board you can’t fix in-house?</h2><p>Send it to our bench. We diagnose it, quote it, and repair it for your shop.</p><a class="btn btn--navy" href="${r}contact/index.html#request">Send a repair job</a></div></div>
  ${contactRow()}
</div></section>`;

export const postCard = (r, p, tag = "h3") => `<a class="post" href="${r}blog/${p.slug}/index.html"><img src="${r}assets/images/${p.img}" alt="" width="1200" height="900" loading="lazy"><small>${esc(p.cat)}, ${p.date}</small><${tag}>${esc(p.title)}</${tag}></a>`;
