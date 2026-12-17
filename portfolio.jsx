"use client";

import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import { ArrowUpRight, ArrowRight, Plus } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  CONTENT — placeholder copy, swap in real project details later     */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const SOCIALS = [
  { label: "BE", name: "Behance", href: "https://www.behance.net/shanupv23997" },
  { label: "IG", name: "Instagram", href: "https://instagram.com/vaibhav239" },
  { label: "LI", name: "LinkedIn", href: "https://linkedin.com/in/shanu23997" },
  { label: "Email", name: "Email", href: "mailto:hello@vaibhavkumar.design" },
];

/* Where the "Peek into my garage" button on the About page goes. Right now it
   is his own My Car Garage app on claude.ai, which is PRIVATE until he shares
   it. Share that page publicly, or swap this for any public link (Instagram,
   a Behance board...), before launch. */
const GARAGE_URL = "https://claude.ai/artifact/RBcuRsvaDRVhdSDDcSLmS7";

/* The photo in that same section (a blue diecast on grid paper) is embedded as
   DIECAST_PHOTO_DATA on the very last line of this file, so the single file works
   anywhere. In a real project, save the JPG to /public/images/ and set the <img>
   src in GarageCta to that path instead. */

/* Real work from panorbit.in — categorized as: branding (brand identity +
   marketing campaigns, where his role was visual narrative + team lead),
   product (websites/apps, where he moved from senior designer to team lead),
   film (styleframes + art direction for motion/ad films). Images and links
   are real; blurbs are original summaries, not copied from Panorbit's copy —
   swap in his own words wherever he wants a more personal voice. */
const CATEGORY_LABELS = {
  branding: "Branding & Marketing",
  product: "Product & UI/UX",
  film: "Films",
};

const CATEGORY_ROLE = {
  branding: "Visual narrative lead · Team lead",
  product: "Senior Designer → Design Lead",
  film: "Styleframes & Art Direction",
};

/* Files on panorbit.in live under one folder; PB() adds it. */
const PB = (path) => `https://panorbit.in/wp-content/uploads/${path}`;

const FEATURED_IDS = ["tup-x", "hire-with-eve", "admiral-flipkart", "kula"];

const WORK_PROJECTS = [
  // ---------------- Branding & Marketing ----------------
  {
    id: "excellentia",
    title: "Excellentia Branding",
    category: "branding",
    year: "2023",
    blurb:
      "Full identity for a K-12 school built around one line: excel beyond imagination. Bold colour and expressive shapes, carried from uniforms to signage.",
    tags: ["Brand Identity", "Brand Playbook", "Extended Branding"],
    image: "https://panorbit.in/wp-content/uploads/2023/12/Panorbit-Excellentia.webp",
    link: "https://panorbit.in/portfolio/excellentia-school-branding-where-kids-excel-beyond-imagination/",
  },
  {
    id: "kites",
    title: "Kites Branding",
    category: "branding",
    year: "2023",
    blurb:
      "Identity for a nursery school built on childhood wonder — a playful mark and a tagline about imagination taking flight, carried across every touchpoint.",
    tags: ["Brand Identity", "Brand Playbook", "Extended Branding"],
    image: "https://panorbit.in/wp-content/uploads/2023/12/Panorbit-Kites.webp",
    link: "https://panorbit.in/portfolio/kites-branding-where-imagination-took-flight/",
  },
  {
    id: "tsh",
    title: "The Sports Habitat Branding",
    category: "branding",
    year: "2023",
    blurb:
      "A rebrand for a sports-infrastructure company that leaned into raw, rebellious energy — bold type, black-and-white photography, a tagline as a rallying cry.",
    tags: ["Brand Identity", "Design Guidelines"],
    image: "https://panorbit.in/wp-content/uploads/2023/01/Panorbit-The-Sports-Habitat.webp",
    link: "https://panorbit.in/portfolio/the-sports-habitat-tsh-branding-becoming-the-game/",
  },
  {
    id: "decrypt",
    title: "Decrypt Branding",
    category: "branding",
    year: "2022",
    blurb:
      "Identity for a Web3.0 conference, built around a logo with deliberately 'missing pixels' — a nod to decentralisation in a minimal, pixel-accented system.",
    tags: ["Brand Identity", "Design Guidelines"],
    image: "https://panorbit.in/wp-content/uploads/2022/01/Panorbit-Decrypt.webp",
    link: "https://panorbit.in/portfolio/decrypt-branding-building-the-future-of-web-3-0/",
  },
  {
    id: "accelerate-her",
    title: "Accelerate Her Branding",
    category: "branding",
    year: "2022",
    blurb:
      "Branding for a 6-week accelerator for women founders — a confident upward-arrow mark and a clean system built to hold its own in a VC pitch room.",
    tags: ["Brand Identity", "Design Guidelines"],
    image: "https://panorbit.in/wp-content/uploads/2022/01/Panorbit-Accelerate-Her.webp",
    link: "https://panorbit.in/portfolio/accelerate-her-branding-empowering-women-in-tech/",
  },
  {
    id: "builders-camp",
    title: "Builder's Camp Branding",
    category: "branding",
    year: "2022",
    blurb:
      "Identity for a developer career workshop built on a LEGO-block metaphor — geeky and colourful, built to feel like part of the coding community.",
    tags: ["Brand Identity", "Design Guidelines"],
    image: "https://panorbit.in/wp-content/uploads/2022/01/Panorbit-Builders-Camp.webp",
    link: "https://panorbit.in/portfolio/builders-camp-branding-building-careers-one-block-at-a-time/",
  },
  {
    id: "devcon",
    title: "DevCon Branding",
    category: "branding",
    year: "2022",
    blurb:
      "Branding for Asia Pacific's largest annual developer summit — a mark blending code brackets with people, over a neon, futuristic system.",
    tags: ["Brand Identity", "Design Guidelines"],
    image: "https://panorbit.in/wp-content/uploads/2022/01/Panorbit-Devcon.webp",
    link: "https://panorbit.in/portfolio/devcon-2022-branding-uniting-the-future-of-developers/",
    highlight: "30,000+ registrations",
  },
  {
    id: "stoka",
    title: "Stoka Branding",
    category: "branding",
    year: "2022",
    blurb:
      "Naming and identity for a sustainable marketplace — the name comes from the Sanskrit word for 'drop'; the system draws on traditional Karnataka Hase art.",
    tags: ["Brand Name", "Brand Identity", "Brand Playbook", "Packaging"],
    image: "https://panorbit.in/wp-content/uploads/2022/12/Panorbit_Stoka.webp",
    link: "https://panorbit.in/portfolio/stoka-building-a-brand-for-change/",
  },
  {
    id: "vivek-bapat",
    title: "Vivek Bapat — Personal Brand",
    category: "branding",
    year: "2023",
    blurb:
      "A personal website and thought-leadership platform for a leadership author and institute founder — credible, clean, built to host his writing long-term.",
    tags: ["Messaging", "Website Strategy", "UX Design"],
    image: "https://panorbit.in/wp-content/uploads/2023/03/Panorbit-Vivek-Bapat.webp",
    link: "https://panorbit.in/portfolio/vivek-bapat/",
  },
  {
    id: "tup-9",
    title: "TUP 9.0 Branding",
    category: "branding",
    year: "2023",
    blurb:
      "Employer-branding campaign for Reliance's flagship student competition, built on one insight: every innovation starts with a question.",
    tags: ["Communication Strategy", "Complete Branding", "Merchandise", "Films"],
    image: "https://panorbit.in/wp-content/uploads/2023/12/Panorbit_TUP_9.webp",
    link: "https://panorbit.in/portfolio/the-ultimate-pitch-season-9-employer-branding-for-reliances-flagship-student-competition/",
    highlight: "19,000+ registrations",
  },
  {
    id: "admiral-social",
    title: "Admiral Appliances — Social Media",
    category: "branding",
    year: "2024",
    blurb:
      "Ongoing social identity and content for an American appliances brand entering India — product reels and a posting rhythm built for trust.",
    tags: ["Social Strategy", "Content Creation", "Paid Marketing"],
    image: "https://panorbit.in/wp-content/uploads/2024/01/Panorbit-Admiral-Appliances-Social-Media.webp",
    link: "https://panorbit.in/portfolio/admiral-appliances-social-media/",
    highlight: "10M+ impressions",
  },
  {
    id: "brigade-plus",
    title: "Brigade Plus — Social Media",
    category: "branding",
    year: "2024",
    blurb:
      "Social content strategy for a real-estate interior design brand — house tours, mood reels and client stories built to look as good as the spaces.",
    tags: ["Social Strategy", "Content Creation", "Analytics"],
    image: "https://panorbit.in/wp-content/uploads/2024/01/Panorbit-Brigade-Plus.webp",
    link: "https://panorbit.in/portfolio/brigade-plus-social-media/",
  },
  {
    id: "admiral-flipkart",
    title: "Admiral Appliances — Flipkart Campaign",
    category: "branding",
    year: "2024",
    blurb:
      "Performance creative and keyword strategy for a Flipkart search-ads launch, in a notoriously hard-to-crack appliances category.",
    tags: ["Strategy", "Creatives", "Media Planning"],
    image: "https://panorbit.in/wp-content/uploads/2024/01/Panorbit-Admiral-Flipkart.webp",
    link: "https://panorbit.in/portfolio/admiral-appliances-india-flipkart-ads-campaign/",
    wide: PB("2025/01/admiral-1.webp"), // wide key visual from the project page (Home highlight card)
    highlight: "3x ROI · 500M+ impressions",
  },
  {
    id: "tup-x",
    title: "TUP X Branding",
    category: "branding",
    year: "2024",
    blurb:
      "Season 10 of Reliance's flagship innovation competition, rebuilt around a 'spark' motif for self-discovery and creativity — a record-breaking season.",
    tags: ["Competitor Analysis", "Complete Branding", "Merchandise", "Films"],
    image: "https://panorbit.in/wp-content/uploads/2024/12/Panorbit_TUP_X.webp",
    link: "https://panorbit.in/portfolio/the-ultimate-pitch-season-10-igniting-the-innovative-spark/",
    wide: PB("2024/08/tup-10-v3-1.webp"), // wide key visual from the project page (Home highlight card)
    highlight: "21,000+ registrations",
  },
  {
    id: "infeedo",
    title: "Infeedo Communication Design",
    category: "branding",
    year: "2023",
    blurb:
      "Communication design and onboarding materials for an employee-experience platform — explainer videos and interfaces built to make a complex product feel simple.",
    tags: ["Communication Design", "Video Content", "Customer-Facing Design"],
    image: "https://panorbit.in/wp-content/uploads/2023/01/Panorbit-Infeedo.webp",
    link: "https://panorbit.in/portfolio/infeedo-communication-design-solutions/",
  },
  {
    id: "airmeet",
    title: "Airmeet Communication",
    category: "branding",
    year: "2020",
    blurb:
      "Communication design for a virtual-events platform during the pandemic — sales decks, ebooks and training videos at a moment when clarity actually mattered.",
    tags: ["Communication Design", "Sales Deck", "Training Videos"],
    image: "https://panorbit.in/wp-content/uploads/2020/01/Panorbit-Airmeet-Communication.webp",
    link: "https://panorbit.in/portfolio/airmeet-comms-creating-sparks-in-communication/",
  },
  {
    id: "zoho",
    title: "Zoho Communication (MEA)",
    category: "branding",
    year: "2024",
    blurb:
      "Thought-leadership decks and communication design for Zoho's Middle East & Africa team — built to feel regionally relevant, not like a global deck in translation.",
    tags: ["Thought Leadership Decks", "Communication Design"],
    image: "https://panorbit.in/wp-content/uploads/2024/12/Panorbit-Zoho.webp",
    link: "https://panorbit.in/portfolio/zoho-communication-design-driving-innovation-in-the-middle-east-africa/",
  },

  // ---------------- Product & UI/UX ----------------
  {
    id: "appsmith",
    title: "Appsmith Website",
    category: "product",
    year: "2022",
    blurb:
      "A UI/UX overhaul of Appsmith's marketing site — simplified navigation, bolder type and micro-interactions built for a developer audience.",
    tags: ["UI & UX Design", "Visual Design", "Responsive Layout"],
    image: "https://panorbit.in/wp-content/uploads/2022/02/Panorbit-Appsmith.webp",
    link: "https://panorbit.in/portfolio/appsmith-website/",
  },
  {
    id: "trifit",
    title: "TriFit App",
    category: "product",
    year: "2024",
    blurb:
      "Product design for a social fitness app — dark theme, pop colour and gamified challenge mechanics built to make habit-building feel social.",
    tags: ["Product Architecture", "UI/UX Design"],
    image: "https://panorbit.in/wp-content/uploads/2024/01/Panorbit-Trifit.webp",
    link: "https://panorbit.in/portfolio/trifit-app/",
  },
  {
    id: "hire-with-eve",
    title: "HirewithEve Website",
    category: "product",
    year: "2024",
    blurb:
      "Website design for an AI recruitment platform — product screens, motion and a SaaS-clean layout built to make an AI product feel tangible.",
    tags: ["Website Strategy", "Visual Storytelling", "Product Integration"],
    image: "https://panorbit.in/wp-content/uploads/2024/09/Panorbit-Hire-with-Eve.webp",
    link: "https://panorbit.in/portfolio/hire-with-eve-website/",
    wide: PB("2025/02/hwe-assets-v2.webp"), // wide key visual from the project page (Home highlight card)
  },
  {
    id: "blueprint",
    title: "Blueprint App",
    category: "product",
    year: "2021",
    blurb:
      "Product design for a construction-management platform built around OCR — dashboards and deviation-tracking UI made for project managers, not designers.",
    tags: ["Product Architecture", "UI/UX Design", "Frontend Development"],
    image: "https://panorbit.in/wp-content/uploads/2021/02/Panorbit-Blueprint.webp",
    link: "https://panorbit.in/portfolio/blueprint-app/",
  },
  {
    id: "vistrian",
    title: "Vistrian App",
    category: "product",
    year: "2021",
    blurb:
      "A ground-up UI/UX redesign of a 20-year-old smart-factory platform — moved a legacy system onto the web without breaking workflows factory teams relied on.",
    tags: ["Legacy Modernisation", "UI/UX Redesign", "Frontend Development"],
    image: "https://panorbit.in/wp-content/uploads/2021/06/Panorbit-Vistrain.webp",
    link: "https://panorbit.in/portfolio/vistrian-app/",
  },

  // ---------------- Films ----------------
  {
    id: "kula",
    title: "Kula Product Film",
    category: "film",
    year: "2024",
    blurb:
      "Styleframes and art direction for a product-launch film — clean product screens and smooth transitions built to make an HR tool feel premium.",
    tags: ["Styleframes", "Art Direction", "Motion Graphics"],
    image: "https://panorbit.in/wp-content/uploads/2024/12/Panorbit-Kula.webp",
    link: "https://panorbit.in/portfolio/kula-product-film/",
  },
];

/* Helper to pull real image/link off a WORK_PROJECTS entry by id */
const wp = (id) => WORK_PROJECTS.find((p) => p.id === id);

/* The "big clients" hover-preview list — order matches how they were named.
   RippleHire isn't published on panorbit.in's public portfolio, so it shows
   a dummy thumbnail (and a small note) until you add `image` + `link` for it. */
const BIG_CLIENTS = [
  { name: "Reliance — The Ultimate Pitch", cat: "Branding & Marketing", image: wp("tup-x").image, link: wp("tup-x").link },
  {
    name: "RippleHire",
    cat: "Product & UI/UX",
    pending: true,
    hint: "Thumbnail for RippleHire, portrait 3:4. Add it as image: here, plus the case-study link.",
  },
  { name: "Kula", cat: "Films", image: wp("kula").image, link: wp("kula").link },
  { name: "Admiral Appliances", cat: "Branding & Marketing", image: wp("admiral-flipkart").image, link: wp("admiral-flipkart").link },
  { name: "Decrypt", cat: "Branding & Marketing", image: wp("decrypt").image, link: wp("decrypt").link },
  { name: "DevCon", cat: "Branding & Marketing", image: wp("devcon").image, link: wp("devcon").link },
  { name: "Appsmith", cat: "Product & UI/UX", image: wp("appsmith").image, link: wp("appsmith").link },
];

/* ------------------------------------------------------------------ */
/*  IMAGES — every picture slot on the site ships with a dummy.
    A dummy is a self-contained SVG (no CDN, no network) that says what
    belongs in the slot, its number, and the size to export it at.
    To go live: paste a real URL (or a /public path) into IMAGES below, or
    into the `image` field of an entry (`avatar` for testimonials) in
    WORK_PROJECTS / BIG_CLIENTS / JOURNAL / SHELF. Leave it "" to keep the
    dummy. A real image is drawn ON TOP of its dummy, so a slow, blocked or
    missing file never leaves a hole. Every slot currently has a real photo
    (see PHOTOS); the dummies stay underneath as a safety net.            */
/* ------------------------------------------------------------------ */
const PH_TONES = {
  dark: ["#2a2a28", "#262a2e", "#2d2826", "#27302b", "#2b2733", "#2e2b22"],
  light: ["#d9d2c4", "#cfd6d4", "#dcd0cc", "#d3d9c8", "#d6d0de", "#e0d8bf"],
};
const PH_FONT = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const PH_MONO = "ui-monospace, Menlo, Consolas, monospace";
const phCache = new Map();
const phHash = (str) => {
  let h = 7;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
};
const phNum = (v) => Math.round(v * 10) / 10;
const phEsc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const phWrap = (text, maxChars) => {
  const lines = [];
  let line = "";
  String(text)
    .split(/\s+/)
    .forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (line && next.length > maxChars) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
  if (line) lines.push(line);
  return lines;
};
const phUri = (svg) =>
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(svg).replace(/'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29");

/*  ph(w, h, label, scheme, opts) → data-URI for one dummy
      w × h        the size to EXPORT for this slot (printed on the dummy)
      opts.n       slot number — matches the image-slots list
      opts.view    roughly how wide it shows on a 1440px screen (keeps text legible)
      opts.tag     where it lives on the site   (only drawn when there's room)
      opts.hint    what to put here             (only drawn when there's room)
      opts.pos     vertical centre of the label block, 0–1 (nudge it clear of text laid on top)
      opts.x       horizontal centre of the label block, 0–1 (default 0.5)
      opts.icon    false to leave the picture glyph out
      opts.avatar  initials-in-a-circle version for the tiny testimonial avatars */
const ph = (w, h, label, scheme = "dark", opts = {}) => {
  const key = JSON.stringify([w, h, label, scheme, opts]);
  if (phCache.has(key)) return phCache.get(key);

  const dark = scheme !== "light";
  const bg = PH_TONES[dark ? "dark" : "light"][phHash(label) % 6];
  const ink = dark ? "#f4f3f0" : "#26231f";
  const soft = dark ? "#a9a69e" : "#5d574d";
  const accent = dark ? "#ff4400" : "#d93b00";
  let body = "";

  if (opts.avatar) {
    const initials = label
      .split(/\s+/)
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    body =
      `<rect width="${w}" height="${h}" fill="${bg}"/>` +
      `<text x="${w / 2}" y="${h / 2}" dy="0.35em" text-anchor="middle" font-family="${PH_FONT}" font-weight="700" ` +
      `font-size="${phNum(w * 0.38)}" letter-spacing="${phNum(-w * 0.015)}" fill="${accent}">${phEsc(initials)}</text>`;
  } else {
    const view = opts.view || Math.min(w, 560);
    const k = w / view; // svg units per on-screen px
    const px = (v) => phNum(v * k);
    const dispH = view * (h / w);
    const roomy = view >= 300 && dispH >= 190; // enough space for tag + hint
    const F = Math.max(12, Math.min(30, view * 0.052)); // label px
    const D = Math.max(10.5, F * 0.6); // size line px
    const Hs = Math.max(11, F * 0.56); // hint px
    const T = 10.5; // tag px
    const I = F * 1.9; // icon px
    const m = 12; // frame inset px
    const showIcon = opts.icon !== false && dispH >= 140;
    const showTag = roomy && !!opts.tag;
    const xf = opts.x == null ? 0.5 : opts.x;
    const X = phNum(w * xf);
    const room = Math.min(view * 0.74, 2 * Math.min(xf, 1 - xf) * view * 0.92); // widest the label block may be (px)

    const labelLines = phWrap(label, Math.max(8, Math.floor(room / (F * 0.6))));
    const hintLines =
      roomy && opts.hint ? phWrap(opts.hint, Math.max(14, Math.floor(Math.min(room * 0.85, 480) / (Hs * 0.55)))) : [];
    const tagBlock = showTag ? T * 1.4 + F * 0.5 : 0;
    const iconBlock = showIcon ? I * 0.78 + F * 0.6 : 0;
    const total =
      tagBlock +
      iconBlock +
      labelLines.length * F * 1.18 +
      (F * 0.3 + D * 1.2) +
      (hintLines.length ? F * 0.55 + hintLines.length * Hs * 1.4 : 0);
    const pos = opts.pos == null ? 0.5 : opts.pos;
    let y = Math.max(m * 2.5, Math.min(dispH - m * 2.5 - total, pos * dispH - total / 2));

    const dims = `${opts.n ? `${opts.n} · ` : ""}${w} × ${h} px`;

    body =
      `<defs><radialGradient id="v" cx="50%" cy="45%" r="78%">` +
      `<stop offset="0" stop-color="#fff" stop-opacity="${dark ? 0.06 : 0.35}"/>` +
      `<stop offset="1" stop-color="#000" stop-opacity="${dark ? 0.22 : 0.1}"/></radialGradient></defs>` +
      `<rect width="${w}" height="${h}" fill="${bg}"/>` +
      `<rect width="${w}" height="${h}" fill="url(#v)"/>` +
      `<path d="M0 0L${w} ${h}M${w} 0L0 ${h}" fill="none" stroke="${ink}" stroke-opacity="0.07" stroke-width="${px(1)}"/>` +
      `<rect x="${px(m)}" y="${px(m)}" width="${phNum(w - 2 * m * k)}" height="${phNum(h - 2 * m * k)}" fill="none" ` +
      `stroke="${ink}" stroke-opacity="0.3" stroke-width="${px(1.5)}" stroke-dasharray="${px(7)} ${px(6)}"/>`;

    // registration + marks on the four corners of the frame
    const arm = px(6);
    [
      [m, m],
      [view - m, m],
      [m, dispH - m],
      [view - m, dispH - m],
    ].forEach(([cx, cy]) => {
      const x = px(cx);
      const yy = px(cy);
      body +=
        `<path d="M${phNum(x - arm)} ${yy}H${phNum(x + arm)}M${x} ${phNum(yy - arm)}V${phNum(yy + arm)}" ` +
        `fill="none" stroke="${accent}" stroke-width="${px(1.5)}" stroke-linecap="round"/>`;
    });

    if (showTag) {
      body +=
        `<text x="${X}" y="${px(y + T * 0.85)}" text-anchor="middle" font-family="${PH_MONO}" font-size="${px(T)}" ` +
        `letter-spacing="${px(1.3)}" fill="${soft}">${phEsc(`DUMMY · ${opts.tag}`.toUpperCase())}</text>`;
      y += tagBlock;
    }

    if (showIcon) {
      const s = px(I);
      body +=
        `<g transform="translate(${phNum(X - s / 2)} ${px(y)})" fill="none" stroke="${accent}" ` +
        `stroke-width="${px(1.6)}" stroke-linecap="round" stroke-linejoin="round">` +
        `<rect width="${s}" height="${phNum(s * 0.78)}" rx="${phNum(s * 0.1)}"/>` +
        `<circle cx="${phNum(s * 0.29)}" cy="${phNum(s * 0.27)}" r="${phNum(s * 0.08)}"/>` +
        `<path d="M0 ${phNum(s * 0.64)}L${phNum(s * 0.31)} ${phNum(s * 0.4)}L${phNum(s * 0.53)} ${phNum(s * 0.58)}` +
        `L${phNum(s * 0.7)} ${phNum(s * 0.45)}L${s} ${phNum(s * 0.67)}"/></g>`;
      y += iconBlock;
    }

    labelLines.forEach((line) => {
      body +=
        `<text x="${X}" y="${px(y + F * 0.92)}" text-anchor="middle" font-family="${PH_FONT}" font-weight="700" ` +
        `font-size="${px(F)}" letter-spacing="${px(-F * 0.02)}" fill="${ink}">${phEsc(line)}</text>`;
      y += F * 1.18;
    });

    y += F * 0.3;
    body +=
      `<text x="${X}" y="${px(y + D * 0.9)}" text-anchor="middle" font-family="${PH_MONO}" font-size="${px(D)}" ` +
      `letter-spacing="${px(0.6)}" fill="${accent}">${phEsc(dims)}</text>`;
    y += D * 1.2;

    if (hintLines.length) {
      y += F * 0.55;
      hintLines.forEach((line) => {
        body +=
          `<text x="${X}" y="${px(y + Hs * 0.95)}" text-anchor="middle" font-family="${PH_FONT}" ` +
          `font-size="${px(Hs)}" fill="${soft}">${phEsc(line)}</text>`;
        y += Hs * 1.4;
      });
    }
  }

  const uri = phUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`);
  phCache.set(key, uri);
  return uri;
};

/* CSS background value: the real image on top, its dummy underneath.
   The dummy is a safety net: if a photo is slow or fails, the labelled dummy
   shows instead of a hole. Set DUMMY_UNDERLAY to false once you've seen every
   photo load, so nothing labelled can flash behind a slow image. */
const DUMMY_UNDERLAY = true;

/* A preview build can carry every photo inside the file. It defines
   window.__IMG__ = { "<photo link>": "data:image/webp;base64,…" } before the app starts,
   and each link below is swapped for its embedded copy. Nothing then depends on the
   network, on a CDN, or on a viewer that blocks outside hosts (the Claude app's file
   preview does). A real deployment defines nothing, so every link is used as written. */
const EMBED = (typeof window !== "undefined" && window.__IMG__) || {};
const picSrc = (u) => (u && EMBED[u]) || u;

const bgImg = (real, dummy) => {
  real = picSrc(real);
  return !real ? `url("${dummy}")` : DUMMY_UNDERLAY ? `url("${real}"), url("${dummy}")` : `url("${real}")`;
};

/* dummy cover for a project — one label, sized for wherever it's shown */
const coverPh = (name, variant = "card", extra = {}) => {
  if (variant === "stack")
    return ph(1920, 1200, name, "dark", {
      view: 1440,
      pos: 0.56,
      tag: "Home / project highlight",
      hint: "Hero shot of the project, wide 16:10. Fills the whole screen behind the title.",
      ...extra,
    });
  if (variant === "thumb")
    return ph(900, 1200, name, "dark", {
      view: 430,
      tag: "Work / big-client hover",
      hint: "Portrait 3:4 thumbnail, shown at about 30% of the screen.",
      ...extra,
    });
  return ph(1200, 504, name, "dark", { view: 429, ...extra });
};

/* ---- Real photos ---------------------------------------------------------
   Two sources. Work imagery (the intro photos, promo, highlight cards, bento,
   process, journal and closing panel) is real: the case-study slides from the
   project pages on panorbit.in, listed in SHOTS below. Everything personal
   (the About shelf, portrait stand-in) is royalty-free from Unsplash (Unsplash
   License: free to use, commercially too, no attribution needed; the credits
   below are a courtesy). Project covers on Home and Work come from panorbit.in too.

   U() builds a CDN link already cropped to the slot's shape (imgix
   fit=crop + crop=entropy keeps the busiest part of the photo in frame), at
   about 2x the on-screen size so it stays sharp on retina screens.

   Photos were picked from their titles and tags. To swap one, change its id
   (the "photo-..." part of any images.unsplash.com link) or paste a full URL
   or a /public path into IMAGES. Testimonial avatars stay as initials on
   purpose: those quotes are placeholders, so they don't get a stranger's face. */
const U = (id, w, h) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=entropy&w=${w}&h=${h}&q=80`;

/* key: { CDN id, photographer, unsplash.com/photos/<page> } */
const PHOTOS = {
  aboutPortrait: { id: "photo-1763575648374-4aa2da800fac", by: "Kwami Fattah Al Sissi", page: "HAephVZmijo" }, // hands drawing (no face: stand-in until a real portrait)
  shelf1: { id: "photo-1669136644533-dcd023364f15", by: "Jay Key", page: "-xBJ3MdJcDg" }, // kaiju art toy
  shelf2: { id: "photo-1765118460712-036937551d15", by: "tommao wang", page: "dEDee6JHr_k" }, // blue diver figurine
  shelf3: { id: "photo-1519847015009-d834259a181b", by: "Brunxs", page: "923_XGZsOlU" }, // astronaut figures
  shelf4: { id: "photo-1538292999061-16ca3647ab1c", by: "Sandy Millar", page: "6TZ1Xp3ZNA4" }, // long-legged teddy bear
  shelf5: { id: "photo-1623295783032-6af0e569659e", by: "shri", page: "Nn6AFoSXO24" }, // boxed vinyl figure
  ripplehire: { id: "photo-1551721434-8b94ddff0e6d", by: "Daniel Korpai", page: "aUmq85-2V7I" }, // stand-in: phone in hand
};
const photo = (key, w, h) => U(PHOTOS[key].id, w, h);

/* ---- Real work, from the project pages on panorbit.in --------------------
   Every project page carries its own set of wide case-study slides (1920 x
   1080): mock-ups, brand sheets, app screens. They are linked straight from
   panorbit.in, the same way the covers are. A SHOTS entry names the file, the
   project it belongs to, and, when the slot is a different shape from the
   slide, where the crop should look (CSS background-position; posM is the
   phone hero). To swap one, paste another path from that project's page. */
const SHOTS = {
  hero: { path: "2024/08/decrypt-v3-8.webp", project: "Decrypt Branding", pos: "50% 50%", posM: "44% 50%" },
  promo: { path: "2024/08/builders-camp-v3-3.webp", project: "Builder's Camp Branding" },
  introA: { path: "2024/08/sports-habitat-v3-11.webp", project: "The Sports Habitat Branding" },
  introB: { path: "2025/03/Trifit_v2.webp", project: "TriFit App" },
  introC: { path: "2022/12/stoka-v3-1.webp", project: "Stoka Branding" },
  introD: { path: "2024/08/ecxellentia-v3-7.webp", project: "Excellentia Branding" },
  introE: { path: "2024/08/tup-10-v3-5.webp", project: "TUP X Branding", pos: "53% 50%" },
  introF: { path: "2024/08/kites-v3-7.webp", project: "Kites Branding" },
  bentoDesk: { path: "2024/08/accelerate-her-v3-3.webp", project: "Accelerate Her Branding" },
  bentoProcess: { path: "2024/08/brigade-plus-v3-5.webp", project: "Brigade Plus — Social Media" },
  bentoClient: { path: "2024/08/admiral-v2-5.webp", project: "Admiral Appliances — Social Media" },
  process: { path: "2024/08/stoka-v3-2.jpg", project: "Stoka Branding" },
  faq: { path: "2024/08/zoho-v3-5.webp", project: "Zoho Communication (MEA)" },
  closingBg: { path: "2024/08/devcon-v3-6.webp", project: "DevCon Branding" },
  journal1: { path: "2022/12/stoka-v3-10.webp", project: "Stoka Branding" },
  journal2: { path: "2024/08/kites-v3-4.webp", project: "Kites Branding" },
  journal3: { path: "2024/08/tup-10-v3-10.webp", project: "TUP X Branding" },
};
const shot = (key) => PB(SHOTS[key].path);
const focus = (key) => SHOTS[key]?.pos || "center";


/* Every slot has a photo now. Set one to "" to bring its dummy back. */
const IMAGES = {
  hero: shot("hero"),
  promo: shot("promo"),
  introA: shot("introA"),
  introB: shot("introB"),
  introC: shot("introC"),
  introD: shot("introD"),
  introE: shot("introE"),
  introF: shot("introF"),
  bentoDesk: shot("bentoDesk"),
  bentoProcess: shot("bentoProcess"),
  bentoClient: shot("bentoClient"),
  process: shot("process"),
  faq: shot("faq"),
  closingBg: shot("closingBg"),
  aboutPortrait: photo("aboutPortrait", 1400, 1700),
  ripplehire: photo("ripplehire", 900, 1200), // RippleHire hover thumbnail, until the real one exists
};

/* The dummies. Numbers run in the order a visitor scrolls: Home, then About. */
const PLACEHOLDER = {
  hero: ph(1920, 1080, "Hero image", "dark", {
    n: "01",
    view: 1440,
    pos: 0.42,
    tag: "Home / hero",
    hint: "Portrait of you, or your desk with toys and a sketchbook. Dark and moody, with room for the headline on top.",
  }),
  heroM: ph(1080, 1920, "Hero image, phone", "dark", {
    n: "01",
    view: 390,
    pos: 0.64,
    tag: "Home / hero on phones",
    hint: "Same photo as the desktop hero (or a portrait crop of it). Keep the subject near the middle.",
  }),
  promo: ph(1800, 1500, "Promo still", "dark", {
    n: "02",
    view: 835,
    pos: 0.9,
    icon: false,
    tag: "Home / promo panel",
    hint: "Best frame from your hero project or reel. Sits behind the headline.",
  }),
  introA: ph(706, 1070, "Sketch work", "dark", { n: "03", view: 265 }),
  introB: ph(706, 1070, "UI screens", "dark", { n: "04", view: 265 }),
  introC: ph(706, 1070, "Print / brand", "dark", { n: "05", view: 265 }),
  introD: ph(706, 1070, "Type detail", "dark", { n: "06", view: 265 }),
  introE: ph(706, 1400, "Toy photo", "dark", { n: "07", view: 265 }),
  introF: ph(706, 1070, "Packaging detail", "dark", { n: "08", view: 265 }),
  bentoDesk: ph(1200, 990, "Portrait at your desk", "light", { n: "09", view: 432, pos: 0.34 }),
  bentoProcess: ph(1200, 990, "Process shot", "light", { n: "10", view: 432, pos: 0.34 }),
  bentoClient: ph(1200, 480, "Client call", "light", { n: "11", view: 432, pos: 0.3, x: 0.72, icon: false }),
  process: ph(1360, 1000, "Workspace photo", "dark", {
    n: "12",
    view: 569,
    tag: "Home / process",
    hint: "Where the work happens: desk, wall of sketches, shelf of toys.",
  }),
  faq: ph(1200, 380, "Portrait / office", "dark", { n: "13", view: 474 }),
  journal1: ph(1200, 530, "Toy packaging photo", "dark", { n: "18", view: 427 }),
  journal2: ph(1200, 530, "Sketch-to-sculpt process", "dark", { n: "19", view: 427 }),
  journal3: ph(1200, 530, "Conference photo", "dark", { n: "20", view: 427 }),
  closingBg: ph(1920, 1080, "Studio or team photo", "dark", {
    n: "21",
    view: 1440,
    pos: 0.84,
    tag: "Every page / closing panel",
    hint: "Wide shot of your studio, desk or team. It shows desaturated behind the closing line.",
  }),
  aboutPortrait: ph(1400, 1700, "Portrait of Vaibhav", "dark", {
    n: "22",
    view: 506,
    tag: "About / portrait",
    hint: "A proper portrait. Natural light, shoulders up or half-length.",
  }),
};

/* real image (if any) over the slot's dummy */
const slot = (key) => bgImg(IMAGES[key], PLACEHOLDER[key]);

const SERVICES = [
  {
    n: "01",
    title: "UI/UX Design",
    body: "Websites and apps designed around how people actually use them — wireframes through to polished screens.",
  },
  {
    n: "02",
    title: "Graphic Design & Illustration",
    body: "Posters, postcards and illustration work that starts with a sketch and ends up somewhere unexpected.",
  },
  {
    n: "03",
    title: "Photography & Visual Merchandising",
    body: "An eye trained on the retail floor — photography, styling and merchandising for real physical spaces.",
  },
];

/* real numbers, pulled straight from his Behance profile */
const STATS = [
  { value: "24+", label: "Projects on Behance" },
  { value: "1,189+", label: "Project views" },
  { value: "19", label: "Appreciations" },
  { value: "2018", label: "Sharing work since" },
];

const SKILLS_TICKER = [
  "UI/UX Design",
  "Graphic Design",
  "Illustration",
  "Photography",
  "Visual Merchandising",
  "Android Apps",
];

const PROCESS = [
  {
    n: "01",
    title: "Discover",
    body: "A short call to get the brief, references and constraints straight before anything gets drawn.",
  },
  {
    n: "02",
    title: "Design",
    body: "Concepts, revisions, and a lot of back-and-forth until it feels obviously right, not just fine.",
  },
  {
    n: "03",
    title: "Deliver",
    body: "Final files, source assets, and a quick walkthrough of everything so nothing's a mystery.",
  },
];

const FAQS = [
  {
    q: "How fast can you turn a project around?",
    a: "Most identity or illustration projects land in 2–3 weeks. Bigger packaging or multi-character work takes longer — I'll give you a real timeline before we start, not an optimistic one.",
  },
  {
    q: "Do you take on both branding and illustration work?",
    a: "Yes — most projects end up needing a bit of both, and I'd rather handle it end to end than hand you off between specialists.",
  },
  {
    q: "What if I need extra revisions?",
    a: "Every project includes a set number of revision rounds up front. If we need more, we just talk about it — no surprise fees.",
  },
  {
    q: "Are you open to ongoing or retainer work?",
    a: "Definitely. A good chunk of my work is repeat clients who'd rather not re-explain their brand every time.",
  },
  {
    q: "How do we actually kick things off?",
    a: "Send a note through the contact page with a rough idea of what you need — I'll reply with questions or a quick call time.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Vaibhav turned a two-line brief into a full character world we still use today. Genuinely didn't expect to love a mascot this much.",
    name: "Priya Nair",
    role: "Founder",
    company: "Loom & Larch",
    avatar: "",
    avatarDummy: ph(160, 160, "Priya Nair", "dark", { avatar: true }),
  },
  {
    quote:
      "Fast, opinionated in the right way, and unreasonably good at packaging. Our box art gets more comments than the product.",
    name: "Marcus Webb",
    role: "Brand Lead",
    company: "Northline Goods",
    avatar: "",
    avatarDummy: ph(160, 160, "Marcus Webb", "dark", { avatar: true }),
  },
  {
    quote:
      "He asks better questions about our brand than we do. The identity work held up through two rebrand panics — that's the real test.",
    name: "Sana Iqbal",
    role: "Marketing Manager",
    company: "Fernweh Studio",
    avatar: "",
    avatarDummy: ph(160, 160, "Sana Iqbal", "dark", { avatar: true }),
  },
  {
    quote:
      "Somehow made a fintech app feel warm without being twee. Rare skill. Also has extremely strong opinions about vinyl toys.",
    name: "Tomás Ríos",
    role: "Product Lead",
    company: "Basecoin",
    avatar: "",
    avatarDummy: ph(160, 160, "Tomás Ríos", "dark", { avatar: true }),
  },
];

const JOURNAL = [
  {
    title: "Why Toy Packaging Is Secretly Great Design",
    excerpt:
      "The box has to sell the toy through a plastic window from three feet away. That's a harder brief than most branding jobs.",
    date: "Coming soon",
    image: shot("journal1"),
    dummy: PLACEHOLDER.journal1,
  },
  {
    title: "Sketch to Sculpt: My Actual Process",
    excerpt:
      "What a character design project looks like from first doodle to a file a sculptor can actually use.",
    date: "Coming soon",
    image: shot("journal2"),
    dummy: PLACEHOLDER.journal2,
  },
  {
    title: "Field Notes: Design Conferences in 2026",
    excerpt:
      "Some notes and a lot of opinions from a year of sitting in the back row with a sketchbook.",
    date: "Coming soon",
    image: shot("journal3"),
    dummy: PLACEHOLDER.journal3,
  },
];

const SHELF = [
  { name: "Sofubi kaiju, 2019", image: photo("shelf1", 800, 800), dummy: ph(800, 800, "Sofubi kaiju", "dark", { n: "23", view: 250 }) },
  { name: "First resin custom", image: photo("shelf2", 800, 800), dummy: ph(800, 800, "Resin custom", "dark", { n: "24", view: 250 }) },
  { name: "Broken-arm astronaut", image: photo("shelf3", 800, 800), dummy: ph(800, 800, "Astronaut figure", "dark", { n: "25", view: 250 }) },
  { name: "Con-exclusive bear", image: photo("shelf4", 800, 800), dummy: ph(800, 800, "Con-exclusive bear", "dark", { n: "26", view: 250 }) },
  { name: "Unopened, on principle", image: photo("shelf5", 800, 800), dummy: ph(800, 800, "Unopened box", "dark", { n: "27", view: 250 }) },
];

/* Panorbit is his current role, per his own bio. Earlier roles came from his
   Behance resume — exact date ranges weren't listed there, so left as "—"
   rather than invented; fill in real dates when you have them */
const EXPERIENCE = [
  { year: "Now", role: "Project Head & Design Lead", place: "Panorbit" },
  { year: "—", role: "UI/UX Designer", place: "ICE Labs" },
  { year: "—", role: "Visual Merchandiser", place: "Decathlon, Chennai" },
  { year: "—", role: "Photography & Videography", place: "Green Meadows Resort" },
  { year: "—", role: "Visual Merchandiser", place: "Maalgadi, Chennai" },
];

/* ------------------------------------------------------------------ */
/*  HOOKS                                                              */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  MOTION SYSTEM                                                      */
/*  Reverse-engineered from arpeggio.framer.website. Every delay,      */
/*  duration, spring and scroll range below was measured on the live   */
/*  site (1920 x 958 viewport).                                        */
/* ------------------------------------------------------------------ */

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const mix = (a, b, t) => a + (b - a) * t;
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* Framer pre-samples its springs into WAAPI keyframes. We bake a real damped
   spring into a CSS linear() easing instead: same curve, off the main thread. */
function makeSpring({ stiffness = 150, damping = 24, mass = 1, duration } = {}) {
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  const pos = (t) => {
    if (zeta < 1) {
      const wd = w0 * Math.sqrt(1 - zeta * zeta);
      return 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
    }
    if (zeta === 1) return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
    const s = Math.sqrt(zeta * zeta - 1);
    const r1 = w0 * (zeta - s);
    const r2 = w0 * (zeta + s);
    return 1 - (r2 * Math.exp(-r1 * t) - r1 * Math.exp(-r2 * t)) / (r2 - r1);
  };
  let T = duration ? duration / 1000 : 0.2;
  if (!duration) {
    for (let t = 0.02; t < 6; t += 0.02) if (Math.abs(1 - pos(t)) > 0.002) T = t + 0.02;
  }
  const n = Math.max(24, Math.min(90, Math.round(T * 40)));
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push(+pos((T * i) / n).toFixed(4));
  pts[n] = 1;
  return { duration: Math.round(T * 1000), easing: `linear(${pts.join(", ")})` };
}

const SPRING = {
  menu: makeSpring({ stiffness: 150, damping: 24 }), // menu panel + content, w0 = 12.2 rad/s
  word: makeSpring({ stiffness: 55, damping: 14.8, duration: 1300 }), // hero wordmark, critically damped
  pop: makeSpring({ stiffness: 27.5, damping: 6.3, duration: 2000 }), // hero CTA bounce, ~9% overshoot
  card: makeSpring({ stiffness: 28, damping: 10.5 }), // appear-once cards, tau = 190 ms
  stat: makeSpring({ stiffness: 260, damping: 15 }), // stat tiles, small bounce
  cursor: makeSpring({ stiffness: 77, damping: 13.6, duration: 1000 }), // cursor variant morph, ~2% overshoot
};

/* Appear-once reveals (time-based, not scrubbed). Fires when an element's top
   crosses ~88% of the viewport. y = start offset in px, dur/delay in ms. */
const REVEAL = {
  title: { y: 11.7, dur: 900, delay: 70, ease: "cubic-bezier(.25,.46,.45,.94)" }, // section titles + labels
  card: { y: 56, dur: SPRING.card.duration, delay: 140, ease: SPRING.card.easing }, // service / bento / testimonial cards
  stat: { y: 20, dur: SPRING.stat.duration, delay: 0, ease: SPRING.stat.easing }, // stat tiles
  slow: { y: 40, dur: 1500, delay: 0, ease: "cubic-bezier(.44,0,.56,1)" }, // journal items
  fade: { y: 0, dur: 900, delay: 0, ease: "cubic-bezier(.25,.46,.45,.94)" },
};

/* Smooth scroll: the Lenis defaults found in the Framer bundle
   (lerp 0.1, wheel multiplier 1, touch stays native). */
const LENIS = { lerp: 0.1, wheelMultiplier: 1 };
const smooth = { jump: (y) => window.scrollTo(0, y) };

function useSmoothScroll(locked) {
  const lockedRef = useRef(locked);
  lockedRef.current = locked;
  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return undefined;
    const html = document.documentElement;
    html.classList.add("lenis", "lenis-smooth");
    let current = window.scrollY;
    let target = current;
    let animating = false;
    let last = performance.now();
    let raf = 0;
    const limit = () => Math.max(0, html.scrollHeight - window.innerHeight);

    const frame = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (animating) {
        // Lenis damps with 1 - exp(-lerp * 60 * dt): frame-rate independent
        current += (target - current) * (1 - Math.exp(-LENIS.lerp * 60 * dt));
        if (Math.abs(target - current) < 0.05) {
          current = target;
          animating = false;
        }
        window.scrollTo(0, current);
      }
      raf = requestAnimationFrame(frame);
    };
    const onWheel = (e) => {
      if (e.ctrlKey || lockedRef.current || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (!animating) {
        current = window.scrollY;
        target = current;
      }
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      target = Math.min(limit(), Math.max(0, target + e.deltaY * unit * LENIS.wheelMultiplier));
      animating = true;
    };
    const onScroll = () => {
      // keyboard, scrollbar drag, anchors: keep our state in sync with native scrolling
      if (!animating) {
        current = window.scrollY;
        target = current;
      }
    };
    smooth.jump = (y) => {
      current = y;
      target = y;
      animating = false;
      window.scrollTo(0, y);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      html.classList.remove("lenis", "lenis-smooth");
      smooth.jump = (y) => window.scrollTo(0, y);
    };
  }, []);
}

/* One shared rAF loop drives every scroll-scrubbed track (hero shrink,
   converging image pairs, sticky cards, footer zoom). Callbacks only run
   when scroll position or viewport size changed. */
const scrollSubs = new Set();
let scrollLoop = 0;
function runScrollLoop() {
  if (scrollLoop) return;
  let lastY = -1;
  let lastW = -1;
  let lastH = -1;
  const tick = () => {
    const y = window.scrollY;
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (y !== lastY || w !== lastW || h !== lastH) {
      lastY = y;
      lastW = w;
      lastH = h;
      scrollSubs.forEach((fn) => fn(y, h, w));
    }
    scrollLoop = requestAnimationFrame(tick);
  };
  scrollLoop = requestAnimationFrame(tick);
}

function useScrollFrame(cb) {
  const ref = useRef(cb);
  ref.current = cb;
  useIsoLayoutEffect(() => {
    const fn = (y, h, w) => ref.current(y, h, w);
    scrollSubs.add(fn);
    runScrollLoop();
    fn(window.scrollY, window.innerHeight, window.innerWidth);
    return () => {
      scrollSubs.delete(fn);
      if (!scrollSubs.size) {
        cancelAnimationFrame(scrollLoop);
        scrollLoop = 0;
      }
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/*  PRIMITIVES                                                         */
/* ------------------------------------------------------------------ */

/* appear-once reveal: WAAPI, fires when the element's top crosses ~88% of the
   viewport, then hands the element back to its own stylesheet */
function Reveal({ as: Tag = "div", className = "", delay = 0, variant = "title", children, style, ...rest }) {
  const ref = useRef(null);
  const v = REVEAL[variant] || REVEAL.title;
  const [armed] = useState(() => !prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el || !armed) return undefined;
    let anim = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        anim = el.animate(
          [
            { opacity: 0.001, transform: `translateY(${v.y}px)` },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          { duration: v.dur, delay: v.delay + delay, easing: v.ease, fill: "both" }
        );
        anim.onfinish = () => {
          el.style.opacity = "";
          el.style.transform = "";
          anim.cancel();
        };
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (anim) anim.cancel();
    };
  }, [armed]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={armed ? { opacity: 0.001, transform: `translateY(${v.y}px)`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Eyebrow({ secondary, children }) {
  return (
    <span className="eyebrow">
      <i className="eyebrow__ring" />
      {children}
      {secondary ? (
        <>
          <i className="eyebrow__sep" />
          <span className="eyebrow__secondary">{secondary}</span>
        </>
      ) : null}
    </span>
  );
}

function CTAButton({ children, onClick, variant = "solid" }) {
  return (
    <button className={`cta cta--${variant}`} onClick={onClick}>
      <span>{children}</span>
      <ArrowUpRight size={16} strokeWidth={2} />
    </button>
  );
}

function CtaRow({ tagline, links }) {
  return (
    <div className="cta-row">
      <p className="tagline-serif">{tagline}</p>
      <div className="cta-row__links">
        <i className="cta-row__dot" />
        {links.map((l, i) => (
          <React.Fragment key={l.label}>
            {i > 0 ? <i className="cta-row__sep" /> : null}
            <button className="text-link" onClick={l.onClick}>
              {l.label}
            </button>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function LiveClock({ label = "Local time", tz = "GMT+5:30" }) {
  const [now, setNow] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="clock">
      <span className="clock__time">{now}</span>
      <span className="clock__label">
        {label} ({tz})
      </span>
    </div>
  );
}

/* The two giant wordmarks (hero + footer) are sized by measuring, not by a guessed
   ratio: a hidden copy of the text is set at 100px, and the real one is scaled until it
   spans its box. A longer name still fits edge to edge, and a fallback font (Inter not
   loaded yet, or blocked by the viewer) can't push it off screen. The negative tracking
   leaves the ink about 0.03em right of its box, so the CSS nudges the word back by that
   much and `fill` keeps a hair of air at the sides. */
function FitWord({ className, text, fill = 0.995, max = 520 }) {
  const box = useRef(null);
  const probe = useRef(null);
  useIsoLayoutEffect(() => {
    const b = box.current;
    const p = probe.current;
    if (!b || !p) return undefined;
    let raf = 0;
    const fit = () => {
      const w = p.offsetWidth; // layout width at 100px type, so the entrance scale doesn't matter
      const avail = b.clientWidth;
      if (!w || !avail) return;
      const size = Math.min(max, (100 * avail * fill) / w);
      if (Math.abs(size - (parseFloat(b.style.fontSize) || 0)) > 0.05) b.style.fontSize = `${size.toFixed(2)}px`;
    };
    const queue = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(fit);
    };
    fit();
    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(queue);
      ro.observe(b);
      ro.observe(p);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(queue);
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      window.removeEventListener("resize", queue);
    };
  }, [text, fill, max]);
  return (
    <h2 className={className} ref={box} aria-hidden="true">
      <span className="fitword__probe" ref={probe}>
        {text}
      </span>
      {text}
    </h2>
  );
}

/* custom cursor — a 24px accent dot that snaps to the pointer. Over anything
   tagged data-cursor="visit" it morphs into a large "Visit" disc (spring, 1s);
   over the Work-hero fan (data-cursor="drag") into a smaller "Drag" disc. */
function CustomCursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return undefined;
    document.body.classList.add("cursor-none-active");
    const el = ref.current;
    if (!el) return undefined;
    const move = (e) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.classList.add("is-on");
    };
    const over = (e) => {
      const host = e.target && e.target.closest ? e.target.closest("[data-cursor]") : null;
      el.dataset.variant = host ? host.getAttribute("data-cursor") : "default";
    };
    const leave = () => el.classList.remove("is-on");
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      document.body.classList.remove("cursor-none-active");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);
  return (
    <div className="cursor" ref={ref} data-variant="default" aria-hidden="true">
      <div className="cursor__disc">
        <span className="cursor__label cursor__label--visit">Visit</span>
        <span className="cursor__label cursor__label--drag">Drag</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  NAV + HAMBURGER OVERLAY                                            */
/* ------------------------------------------------------------------ */

function NavBar({ setPage, menuOpen, setMenuOpen }) {
  return (
    <header className="nav">
      <div className="nav__socials">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} className="nav__social">
            {s.label}
          </a>
        ))}
      </div>

      <button className="nav__logo" onClick={() => setPage("home")} aria-label="Go to home">
        Vaibhav<span className="nav__logo-last"> Kumar</span>
      </button>

      <button
        className={`hamburger ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span className="hamburger__icon">
          <i />
          <i />
        </span>
      </button>
    </header>
  );
}

/* top-anchored glass panel: scaleY 0 -> 1 on a critically damped spring,
   content fades in on the same spring, burger morphs into a cross */
function MenuOverlay({ open, page, setPage, setMenuOpen }) {
  return (
    <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="menu__panel" />
      <div className="menu__content">
        <div className="menu__info">
          <p>
            Based in <span className="accent-word">Bangalore</span> and open to work worldwide.
          </p>
          <LiveClock label="Current time zone" tz="GMT+5:30" />
        </div>

        <div className="menu__side">
          <nav className="menu__links">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                className={`menu__link ${page === l.id ? "is-active" : ""}`}
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  setPage(l.id);
                  setMenuOpen(false);
                }}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="menu__small">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} tabIndex={open ? 0 : -1} target="_blank" rel="noreferrer">
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HOME                                                                */
/* ------------------------------------------------------------------ */

/* registration marks on the black grid; in the hero they fly in on load
   (edge columns slide in sideways, middle columns rise) */
const PLUS_COLS = [2.5, 33.7, 65, 96.5];
function PlusGrid({ rows = 4, animated = false }) {
  // rows: a count (evenly spaced) or an explicit list of 0-1 positions
  const ys = Array.isArray(rows) ? rows : Array.from({ length: rows }, (_, r) => (r + 0.5) / rows);
  const cells = [];
  ys.forEach((y, r) => {
    PLUS_COLS.forEach((x, c) => {
      cells.push(
        <i
          key={`${r}-${c}`}
          data-c={c}
          style={{
            left: `${x}%`,
            top: `${y * 100}%`,
            animationDelay: animated ? `${1300 + c * 50}ms` : undefined,
          }}
        />
      );
    });
  });
  return (
    <div className={`plusgrid ${animated ? "is-anim" : ""}`} aria-hidden="true">
      {cells}
    </div>
  );
}

/* LOAD SEQUENCE (ms after mount, black start):
     300  hero image  scale 1.6 -> 1, 2000ms, cubic-bezier(.5,.26,.31,1.01)
     400  wordmark    scale .5 -> 1, 1300ms, critically damped spring
    1000  headline    rises 100px, 1320ms          1200 tagline   1600 subline
    1300  plus marks  slide in 300px / 367px
    2200  CTA         rises 300px with overshoot, 2000ms
    2000  nav fades in
   SCROLL: the image panel shrinks + dims 1 -> 0.41 over the first 560px;
   the text layer fades out over the first 300px. */
function Hero({ setPage }) {
  const panelRef = useRef(null);
  const contentRef = useRef(null);

  useScrollFrame((y) => {
    const panel = panelRef.current;
    const content = contentRef.current;
    if (!panel || !content) return;
    const t = clamp01(y / 560);
    panel.style.transform = `scale(${mix(1, 0.41, t).toFixed(4)})`;
    panel.style.opacity = mix(1, 0.41, t).toFixed(3);
    content.style.opacity = (1 - clamp01(y / 230)).toFixed(3);
    content.style.transform = `translate3d(0, ${(-63 * clamp01(y / 420)).toFixed(1)}px, 0)`;
  });

  return (
    <section className="hero">
      <div className="hero__panel" ref={panelRef}>
        <div className="hero__img" style={{ backgroundImage: slot("hero"), "--hero-m": bgImg(IMAGES.heroMobile || IMAGES.hero, PLACEHOLDER.heroM), "--hero-m-pos": SHOTS.hero.posM || "center" }} />
        <div className="hero__shade" />
      </div>
      <PlusGrid rows={[0.085, 0.53, 0.915]} animated />

      <div className="hero__content" ref={contentRef}>
        <div className="hero__top">
          <div className="hero__lead">
            <h1 className="hero__headline rise" style={{ "--d": "1000ms" }}>
              An eye for detail,
              <br />a shelf full of ideas.
            </h1>
            <p className="hero__lede rise" style={{ "--d": "1600ms" }}>
              <i className="eyebrow__ring" />
              <span>
                I'm Vaibhav — I lead design at Panorbit, blending UI/UX, branding and AI-assisted workflows. There's
                usually a toy on the desk too.
              </span>
            </p>
            <div className="hero__cta pop">
              <CTAButton onClick={() => setPage("work")}>View my work</CTAButton>
            </div>
          </div>
          <p className="tagline-serif hero__tagline rise" style={{ "--d": "1200ms" }}>
            A shelf full of ideas—
          </p>
        </div>
        <FitWord className="hero__wordmark" text="Vaibhav Kumar" />
      </div>
    </section>
  );
}

/* STICKY INTRO + SCROLLING IMAGE PAIRS
   The stage pins for 2340px (at 1920 wide). Inside it:
   - the promo panel scales 1 -> 0.61 across the pinned scroll
   - three pairs of images slide in from the edges and converge on the
     centre column (start/end offsets and trigger ranges measured per pair) */
/* `m` is the same slide on a phone (at 390 wide, in px): the photos get two wide
   columns and slide in from the screen edges, then simply settle (to = 0). */
const PAIRS = [
  { top: 0, from: 340, to: 8.5, range: [0.977, 0.246], m: { from: 150, range: [0.99, 0.5] }, a: "introA", b: "introB" },
  { top: 38.6, from: 292, to: 27, range: [0.874, 0.289], m: { from: 130, range: [0.99, 0.5] }, a: "introC", b: "introD" },
  { top: 77, from: 311, to: 46, range: [0.912, 0.328], m: { from: 140, range: [0.99, 0.5] }, a: "introE", b: "introF", tall: true },
];

function IntroStage() {
  const stageRef = useRef(null);
  const promoRef = useRef(null);
  const imgRefs = useRef([]);

  useScrollFrame((y, vh, vw) => {
    const stage = stageRef.current;
    const promo = promoRef.current;
    if (!stage || !promo) return;
    const r = stage.getBoundingClientRect();
    const hold = r.height - vh;
    const p = hold > 160 ? clamp01((-r.top - hold * 0.0094) / (hold * 0.957)) : 0;
    promo.style.transform = `scale(${mix(1, 0.61, p).toFixed(4)})`;
    const phone = vw <= 820; // the CSS switches to the phone layout at the same width
    const k = phone ? vw / 390 : vw / 1920;
    PAIRS.forEach((pair, i) => {
      const left = imgRefs.current[i * 2];
      const right = imgRefs.current[i * 2 + 1];
      if (!left || !right) return;
      const top = left.getBoundingClientRect().top / vh;
      const range = phone ? pair.m.range : pair.range;
      const q = clamp01((range[0] - top) / (range[0] - range[1]));
      const off = (mix(phone ? pair.m.from : pair.from, phone ? 0 : pair.to, q) * k).toFixed(1);
      left.style.transform = `translate3d(${-off}px, 0, 0)`;
      right.style.transform = `translate3d(${off}px, 0, 0)`;
    });
  });

  return (
    <section className="stage" ref={stageRef}>
      <PlusGrid rows={12} />
      <div className="stage__sticky">
        <div className="stage__promo" ref={promoRef} style={{ backgroundImage: IMAGES.promo ? `linear-gradient(rgba(11,11,10,0.42), rgba(11,11,10,0.42)), ${slot("promo")}` : slot("promo") }} />
        <Reveal as="h2" className="stage__headline">
          Design that
          <br />
          plays well
          <br />
          with others.
        </Reveal>
      </div>
      <div className="stage__pairs">
        {PAIRS.map((pair, i) => (
          <React.Fragment key={i}>
            <div
              className={`pair pair--l ${pair.tall ? "pair--tall" : ""}`}
              ref={(el) => {
                imgRefs.current[i * 2] = el;
              }}
              style={{ "--t": pair.top, backgroundImage: slot(pair.a), backgroundPosition: focus(pair.a) }}
            />
            <div
              className="pair pair--r"
              ref={(el) => {
                imgRefs.current[i * 2 + 1] = el;
              }}
              style={{ "--t": pair.top + 10.3, backgroundImage: slot(pair.b), backgroundPosition: focus(pair.b) }}
            />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}

/* PROJECT HIGHLIGHTS — full-viewport sticky cards that stack; the image inside
   each card settles from 1.37x to 1x over ~0.88 viewport of scroll */
function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  useScrollFrame((y, vh) => {
    const card = cardRef.current;
    const img = imgRef.current;
    if (!card || !img) return;
    const p = clamp01((vh - card.getBoundingClientRect().top) / (vh * 0.877));
    img.style.transform = `scale(${mix(1.37, 1, p).toFixed(4)})`;
  });
  return (
    <a
      ref={cardRef}
      className="pcard"
      href={project.link}
      target="_blank"
      rel="noreferrer"
      data-cursor="visit"
      style={{ zIndex: index + 1 }}
    >
      <div ref={imgRef} className="pcard__img" style={{ backgroundImage: bgImg(project.wide || project.image, coverPh(project.title, "stack")) }} />
      <div className="pcard__shade" />
      <div className="pcard__head">
        <h3 className="pcard__title">{project.title}</h3>
        <i className="pcard__line" />
        <span className="pcard__client">{CATEGORY_LABELS[project.category]}</span>
        <p className="pcard__sub">
          {CATEGORY_ROLE[project.category]} · {project.year}
        </p>
      </div>
    </a>
  );
}

function ProjectStack() {
  const items = FEATURED_IDS.map((id) => WORK_PROJECTS.find((p) => p.id === id)).filter(Boolean);
  return (
    <section className="pstack">
      {items.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} />
      ))}
    </section>
  );
}

/* ticker: constant speed in px/s (70 for the main tickers, 30 for icon rows) */
function Marquee({ items, speed = 70 }) {
  const trackRef = useRef(null);
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    const set = () => el.style.setProperty("--dur", `${(el.scrollWidth / 2 / speed).toFixed(2)}s`);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, [speed]);
  return (
    <div className="marquee">
      <div className="marquee__track" ref={trackRef}>
        {[...items, ...items, ...items, ...items].map((s, i) => (
          <span className="marquee__item" key={i}>
            {s}
            <i className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

function StatsBand() {
  return (
    <section className="band band--black">
      <Reveal as="div">
        <Eyebrow secondary="a quick look">By the Numbers</Eyebrow>
        <h2 className="headline stats__headline">
          Every project starts with a spark of obsession.
        </h2>
      </Reveal>

      <div className="stats__grid">
        {STATS.map((s, i) => (
          <Reveal as="div" variant="stat" className="stats__item" key={s.label} delay={i * 60}>
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.label}</span>
          </Reveal>
        ))}
      </div>

      <Reveal as="p" className="mentions__label" delay={120}>
        What I work in
      </Reveal>
      <Marquee items={SKILLS_TICKER} />
    </section>
  );
}

function ServicesList() {
  const secRef = useRef(null);
  const titleRef = useRef(null);
  /* "what we do" headline grows 0.39 -> 0.97 while the section travels through the viewport */
  useScrollFrame((y, vh) => {
    const sec = secRef.current;
    const title = titleRef.current;
    if (!sec || !title) return;
    const p = clamp01((vh * 0.762 - sec.getBoundingClientRect().top) / (vh * 1.169));
    title.style.transform = `scale(${mix(0.39, 0.97, p).toFixed(4)})`;
  });
  return (
    <section className="band band--white" ref={secRef}>
      <h2 className="headline services__headline" ref={titleRef}>
        what i do
      </h2>
      <Reveal as="p" className="services__sub" delay={60}>
        A tight set of skills, used on almost every project.
      </Reveal>

      <div className="services__list">
        {SERVICES.map((s, i) => (
          <Reveal as="div" variant="card" className="service-row" key={s.n} delay={i * 60}>
            <span className="service-row__n">{`{${s.n}}`}</span>
            <h3 className="service-row__title">
              {s.title} <i className="service-row__dash" />
            </h3>
            <p className="service-row__body">{s.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function BentoGrid() {
  return (
    <section className="band band--white">
      <Reveal as="div">
        <Eyebrow secondary="the short version">Why Work With Me</Eyebrow>
        <h2 className="headline">A studio of one, with the output of more.</h2>
      </Reveal>

      <div className="bento">
        <Reveal
          as="div"
          variant="card" className="bento__card bento__card--tall bento__card--photo-a"
          delay={0}
          style={{ backgroundImage: slot("bentoDesk") }}
        >
          <span className="bento__ring" />
          <h4>Direct Access</h4>
          <p>No account managers, no middlemen — you work with me, directly, sketch to final file.</p>
        </Reveal>

        <Reveal as="div" variant="card" className="bento__card bento__card--icon" delay={60}>
          <span className="bento__pill">Vision — Meet Craft</span>
          <p className="bento__quote">Great ideas, built on your terms.</p>
        </Reveal>

        <Reveal as="div" variant="card" className="bento__card bento__card--orange" delay={100}>
          <h4>Process Tracker</h4>
          <p>Track every revision and file in one shared board — nothing lost in a DM thread.</p>
        </Reveal>

        <Reveal
          as="div"
          variant="card" className="bento__card bento__card--tall bento__card--photo-b"
          delay={140}
          style={{ backgroundImage: slot("bentoProcess") }}
        >
          <span className="bento__ring" />
          <h4>Fast Turnarounds</h4>
          <p>First drafts in 48 hours. Most projects wrapped inside 2–3 weeks.</p>
        </Reveal>

        <Reveal as="div" variant="card" className="bento__card bento__card--stat" delay={40}>
          <span className="bento__stat">12+</span>
          <p>New clients this year</p>
        </Reveal>
        <Reveal as="div" variant="card" className="bento__card bento__card--stat" delay={80}>
          <span className="bento__stat">80%</span>
          <p>Come back for the next project</p>
        </Reveal>
        <Reveal as="div" variant="card" className="bento__card bento__card--icon" delay={120}>
          <h4>Tools I Reach For</h4>
          <p>Figma, Procreate, Blender, and a lot of physical sketchbooks.</p>
        </Reveal>

        <Reveal
          as="div"
          variant="card" className="bento__card bento__card--stat bento__card--photo-c"
          delay={40}
          style={{ backgroundImage: slot("bentoClient") }}
        >
          <span className="bento__stat">100%</span>
          <p>Happy clients (and zero unhappy toys)</p>
        </Reveal>
        <Reveal as="div" variant="card" className="bento__card bento__card--art" delay={80}>
          <h4>Flexible &amp; Scalable</h4>
          <p>One-off project or ongoing partner — happy to flex to what you actually need.</p>
        </Reveal>
        <Reveal as="div" variant="card" className="bento__card bento__card--stat" delay={120}>
          <span className="bento__stars">★★★★★</span>
          <p>Real replies, usually within a day. No chatbots.</p>
        </Reveal>
      </div>
    </section>
  );
}

function ProcessPanel() {
  return (
    <section className="band band--tint">
      <div className="process">
        <Reveal as="div" className="process__copy">
          <Eyebrow secondary="three steps">How It Works</Eyebrow>
          <h2 className="headline">From first sketch to final file.</h2>
          <div className="process__steps">
            {PROCESS.map((p, i) => (
              <Reveal as="div" className="process__step" key={p.n} delay={i * 70}>
                <span className="process__n">{p.n}</span>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <Reveal as="div" className="process__visual" delay={120}>
          <div className="process__visual-inner" style={{ backgroundImage: slot("process") }} />
        </Reveal>
      </div>
    </section>
  );
}

function FAQ({ setPage }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="band band--white">
      <Reveal as="div">
        <Eyebrow secondary="faq">Popular Questions</Eyebrow>
        <h2 className="headline">Quick, honest answers.</h2>
        <p className="faq__sub">Things people usually ask before we start working together.</p>
      </Reveal>

      <div className="faq">
        <div className="faq__list">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="div" className="faq__item" key={f.q} delay={i * 40}>
                <button className="faq__q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span>{f.q}</span>
                  <Plus size={18} className={`faq__icon ${isOpen ? "is-open" : ""}`} />
                </button>
                <div className={`faq__a ${isOpen ? "is-open" : ""}`}>
                  <p>{f.a}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal as="div" className="faq__aside" delay={100}>
          <div className="faq__aside-visual" style={{ backgroundImage: slot("faq") }} />
          <h4>Still have a question?</h4>
          <p>I'm quick to answer and happy to jump on a short call.</p>
          <div className="faq__aside-links">
            <button className="text-link" onClick={() => setPage("contact")}>
              Contact me
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="band band--tint">
      <Reveal as="div">
        <Eyebrow secondary="from past clients">Kind Words</Eyebrow>
        <h2 className="headline">Don't just take my word for it.</h2>
      </Reveal>
      <div className="testimonials">
        {TESTIMONIALS.map((t, i) => (
          <Reveal as="div" variant="card" className="testimonial-card" key={t.name} delay={i * 60}>
            <span className="testimonial-card__mark">“</span>
            <p>{t.quote}</p>
            <div className="testimonial-card__person">
              <div className="testimonial-card__avatar" style={{ backgroundImage: bgImg(t.avatar, t.avatarDummy) }} />
              <div className="testimonial-card__person-text">
                <span className="testimonial-card__name">{t.name}</span>
                <span className="testimonial-card__role">
                  {t.role} · {t.company}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function JournalPreview() {
  return (
    <section className="band band--white">
      <Reveal as="div">
        <Eyebrow secondary="journal — coming soon">From the Sketchbook</Eyebrow>
        <h2 className="headline">Notes on design, toys, and everything between.</h2>
      </Reveal>
      <div className="journal">
        {JOURNAL.map((j, i) => (
          <Reveal as="div" variant="slow" className="journal-card" key={j.title} delay={i * 70}>
            <div className="journal-card__image" style={{ backgroundImage: bgImg(j.image, j.dummy) }} />
            <span className="journal-card__date">{j.date}</span>
            <h4>{j.title}</h4>
            <p>{j.excerpt}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Home({ setPage }) {
  return (
    <>
      <Hero setPage={setPage} />
      <IntroStage />
      <ProjectStack />
      <StatsBand />
      <ServicesList />
      <CtaRow
        tagline="Ready to start something?"
        links={[
          { label: "view my work", onClick: () => setPage("work") },
          { label: "get in touch", onClick: () => setPage("contact") },
        ]}
      />
      <BentoGrid />
      <CtaRow
        tagline="Curious how it works?"
        links={[
          { label: "see the process", onClick: () => setPage("about") },
          { label: "read the faq", onClick: () => setPage("home") },
        ]}
      />
      <ProcessPanel />
      <FAQ setPage={setPage} />
      <Testimonials />
      <JournalPreview />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  WORK — sticky image / parallax case studies                        */
/* ------------------------------------------------------------------ */

const ARCHIVE_TABS = ["All", "branding", "product", "film"];

function WorkArchive() {
  const [tab, setTab] = useState("All");
  const filtered =
    tab === "All" ? WORK_PROJECTS : WORK_PROJECTS.filter((p) => p.category === tab);

  return (
    <section className="band band--white archive">
      <Reveal as="div">
        <Eyebrow secondary={`${WORK_PROJECTS.length} projects`}>The Full Archive</Eyebrow>
        <h2 className="headline">Everything, sorted.</h2>
      </Reveal>

      <div className="archive__tabs">
        {ARCHIVE_TABS.map((t) => (
          <button
            key={t}
            className={`archive__tab ${tab === t ? "is-active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "All" ? "All" : CATEGORY_LABELS[t]}
          </button>
        ))}
      </div>

      <div className="archive__grid">
        {filtered.map((p, i) => (
          <Reveal as="a" variant="card" data-cursor="visit" className="archive-card" key={p.id} delay={(i % 6) * 40} href={p.link} target="_blank" rel="noreferrer">
            <div
              className="archive-card__image"
              style={{ backgroundImage: bgImg(p.image, coverPh(p.title, "card")) }}
            />
            <div className="archive-card__body">
              <span className="archive-card__cat">
                {CATEGORY_LABELS[p.category]} · {p.year}
              </span>
              <h4>{p.title}</h4>
              <p>{p.blurb}</p>
              {p.highlight ? <span className="archive-card__highlight">{p.highlight}</span> : null}
            </div>
            <ArrowUpRight className="archive-card__arrow" size={18} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* hover thumbnail for a big client: its own cover, or the stand-in photo while it's pending */
const clientThumb = (c) => c.image || (c.pending ? IMAGES.ripplehire : "");

function BigClients() {
  const previewRef = useRef(null);
  const [active, setActive] = useState(null);

  /* warm the thumbnails so the first hover doesn't show the dummy */
  useEffect(() => {
    BIG_CLIENTS.forEach((c) => {
      const src = clientThumb(c);
      if (src && !EMBED[src]) new Image().src = src;
    });
  }, []);

  const handleMove = (e) => {
    const el = previewRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
  };

  return (
    <section className="band band--black bigclients" onMouseMove={handleMove}>
      <Reveal as="div" className="bigclients__head">
        <Eyebrow secondary="a few of the bigger ones">Big Clients</Eyebrow>
        <h2 className="headline">Names you'd probably recognise.</h2>
      </Reveal>

      <div className="bigclients__list">
        {BIG_CLIENTS.map((c) => (
          <a
            key={c.name}
            href={c.link}
            target={c.link ? "_blank" : undefined}
            rel={c.link ? "noreferrer" : undefined}
            className={`bigclients__row ${c.pending ? "is-pending" : ""}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c)}
            onPointerLeave={() => setActive(null)}
            onClick={(e) => c.pending && e.preventDefault()}
          >
            {/* phones and tablets have no hover, so each row carries its own small thumbnail there
                (hidden on desktop, where the big cursor-following preview does the job) */}
            {clientThumb(c) ? (
              <i className="bigclients__thumb" aria-hidden="true" style={{ backgroundImage: `url("${picSrc(clientThumb(c))}")` }} />
            ) : null}
            <span className="bigclients__text">
              <span className="bigclients__name">{c.name}</span>
              {c.pending ? <span className="bigclients__note">{IMAGES.ripplehire ? "stock photo" : "dummy thumbnail"}</span> : null}
            </span>
          </a>
        ))}
      </div>

      <div
        ref={previewRef}
        className={`bigclients__preview ${active ? "is-visible" : ""}`}
        style={
          active
            ? {
                backgroundImage: bgImg(
                  clientThumb(active),
                  coverPh(active.name, "thumb", active.pending ? { n: "28", hint: active.hint } : {})
                ),
              }
            : undefined
        }
      />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  WORK HERO — the 3D fan of project covers                            */
/*  Reverse-engineered from the landing carousel on titarvl.framer.website.
    Numbers measured on the live page (full list in the motion spec, section
    12): 12 portrait cards hinged on one vertical spine, 30deg apart, the
    whole thing rolled -20deg and tilted back 40deg under a 1200px
    perspective, turning about its own axis at 18deg/s (one lap in 20 s).
    The 3D itself is plain CSS. One small rAF loop sets the angle, so a pointer
    (mouse, finger or pen) can grab the fan, turn it by hand and throw it. With
    no button down the fan follows the pointer in 3D instead (it leans toward it,
    swings round a little and slides a few pixels its way) and settles back to
    its place in the layout when the pointer goes. The loop sleeps while the fan
    is off screen.  */
/* ------------------------------------------------------------------ */

// The covers on the fan, in order round the circle. Any ids from WORK_PROJECTS.
// Keep 12 so the cards sit 30deg apart (the gap is 360 / how many you list).
const FAN_IDS = [
  "tup-x", "kites", "decrypt", "excellentia", "tsh", "admiral-social",
  "appsmith", "airmeet", "trifit", "stoka", "devcon", "kula",
];

// How the fan turns. It idles at the template's own speed. A pointer can grab it and
// turn it by hand; let go with some speed and it is thrown, then eases back to idle.
// With no button down it follows the pointer in 3D instead: it leans toward it, swings
// round a little with it and slides a few pixels its way, then settles back to its
// place in the layout when the pointer goes.
const FAN_START = -45;    // deg at load (the template starts at about -44)
const FAN_IDLE = 18;      // deg/s, measured on the template: one lap in 20 s
const FAN_EASE = 0.7;     // s for a throw to settle back to the idle speed
const FAN_THROW = 720;    // deg/s, the fastest throw allowed
const FAN_GRIP = 1.2;     // above 1 the cards run a touch ahead of the pointer
const FAN_LEAN = 12;      // deg the whole fan tilts toward the pointer
const FAN_SWING = 22;     // deg the cards swing round with the pointer's x position
const FAN_DRIFT = 0.032;  // how far it slides toward the pointer, as a share of its width
const FAN_REACH = 1.45;   // follow fades in from this many disc radii out
const FAN_FOLLOW = 0.2;   // s, how quickly the fan catches up with the pointer

function ProjectFan() {
  const rootRef = useRef(null);   // .fan: sized by --fw, watched for visibility
  const lookRef = useRef(null);   // .fan__look: leans and slides toward the pointer
  const spinRef = useRef(null);   // .fan__spin: the node that turns
  const grabRef = useRef(null);   // invisible disc over the fan that takes the pointer

  useEffect(() => {
    const root = rootRef.current;
    const look = lookRef.current;
    const spin = spinRef.current;
    const grab = grabRef.current;
    if (!root || !look || !spin || !grab) return undefined;

    const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const still = !!(mq && mq.matches);
    // a: angle (deg) · v: speed (deg/s) · fx, fy: the eased follow vector (inside the unit
    // disc) · ptr: last mouse/pen position · drag: the live grab · raf: pending frame id
    const s = {
      a: still ? -25 : FAN_START, v: still ? 0 : FAN_IDLE, still, drag: null, raf: 0, last: 0,
      dirty: true, vis: false, fw: root.offsetWidth, fx: 0, fy: 0, ptr: { x: 0, y: 0, on: false },
    };

    const paint = () => {
      if (s.a > 720) s.a -= 720;        // keep the number small; a full turn looks the same
      else if (s.a < -720) s.a += 720;
      spin.style.transform = `rotateY(${(s.a + s.fx * FAN_SWING).toFixed(3)}deg)`;
      const slide = s.fw * FAN_DRIFT;
      look.style.transform =
        `translate3d(${(s.fx * slide).toFixed(2)}px, ${(s.fy * slide).toFixed(2)}px, 0) ` +
        `rotateX(${(-s.fy * FAN_LEAN).toFixed(3)}deg) rotateY(${(s.fx * FAN_LEAN).toFixed(3)}deg)`;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - s.last) / 1000));
      s.last = now;
      s.fw = root.offsetWidth;          // measure first, write after, so nothing is forced to re-layout

      // follow: where the pointer is against the grab disc (1 = the disc's edge)
      let tx = 0;
      let ty = 0;
      if (s.ptr.on && !s.still) {
        const r = grab.getBoundingClientRect();
        const R = r.width / 2;
        if (R > 0) {
          const dx = (s.ptr.x - r.left - R) / R;
          const dy = (s.ptr.y - r.top - R) / R;
          const d = Math.hypot(dx, dy) || 1e-6;
          const t = Math.min(1, Math.max(0, (d - 1) / (FAN_REACH - 1)));
          const k = (1 - t * t * (3 - 2 * t)) / Math.max(1, d);   // full inside the disc, fading out beyond it
          tx = dx * k;
          ty = dy * k;
        }
      }
      const f = 1 - Math.exp(-dt / FAN_FOLLOW);
      s.fx += (tx - s.fx) * f;
      s.fy += (ty - s.fy) * f;
      if (!tx && !ty && Math.abs(s.fx) < 0.001 && Math.abs(s.fy) < 0.001) { s.fx = 0; s.fy = 0; }
      const following = tx !== 0 || ty !== 0 || s.fx !== 0 || s.fy !== 0;

      if (!s.drag) {
        // ease the speed to idle (or to a full stop for reduced motion), then advance
        s.v += ((s.still ? 0 : FAN_IDLE) - s.v) * (1 - Math.exp(-dt / FAN_EASE));
        if (s.still && Math.abs(s.v) < 0.05) s.v = 0;
        if (s.v !== 0) { s.a += s.v * dt; s.dirty = true; }
      }
      if (following) s.dirty = true;
      if (s.dirty) { s.dirty = false; paint(); }
      s.raf = s.vis && (s.drag || s.v !== 0 || following) ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (s.raf || !s.vis) return;
      s.last = performance.now();
      s.raf = requestAnimationFrame(frame);
    };

    // degrees per screen pixel, so the nearest card edge (314 x 0.8 stage px from the
    // spine) keeps pace with the pointer whatever size the fan is drawn at
    const perPx = () => (FAN_GRIP * 57.2958) / (314 * 0.8 * (s.fw / 678));

    const down = (e) => {
      if (s.drag || (e.pointerType === "mouse" && e.button !== 0)) return;
      s.drag = { id: e.pointerId, x: e.clientX, sum: 0, hist: [{ t: e.timeStamp, a: 0 }] };
      s.v = 0;
      s.fw = root.offsetWidth;
      try { grab.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
      grab.classList.add("is-grabbing");
      document.body.classList.add("is-fan-grabbing");
      wake();
    };
    const move = (e) => {
      const d = s.drag;
      if (!d || e.pointerId !== d.id) return;
      const da = (e.clientX - d.x) * perPx();
      d.x = e.clientX;
      d.sum += da;
      s.a += da;
      s.dirty = true;
      d.hist.push({ t: e.timeStamp, a: d.sum });
      while (d.hist.length > 2 && e.timeStamp - d.hist[0].t > 100) d.hist.shift();
      if (e.pointerType === "touch") { s.ptr.x = e.clientX; s.ptr.y = e.clientY; s.ptr.on = true; }
    };
    const end = (e) => {
      const d = s.drag;
      if (!d || e.pointerId !== d.id) return;
      s.drag = null;
      grab.classList.remove("is-grabbing");
      document.body.classList.remove("is-fan-grabbing");
      try { grab.releasePointerCapture(d.id); } catch (err) { /* already let go */ }
      if (e.pointerType === "touch") s.ptr.on = false;     // a lifted finger is no longer "hovering"
      // throw it at the speed of the last ~100ms, unless the pointer rested before letting go
      const first = d.hist[0];
      const last = d.hist[d.hist.length - 1];
      const span = (last.t - first.t) / 1000;
      const rested = e.timeStamp - last.t > 90;
      s.v = s.still || e.type !== "pointerup" || rested || span < 0.012
        ? 0
        : Math.max(-FAN_THROW, Math.min(FAN_THROW, (last.a - first.a) / span));
      wake();
    };
    grab.addEventListener("pointerdown", down);
    grab.addEventListener("pointermove", move);
    grab.addEventListener("pointerup", end);
    grab.addEventListener("pointercancel", end);
    grab.addEventListener("lostpointercapture", end);

    // follow mode: a mouse or pen over (or near) the fan, with no button down
    const track = (e) => {
      if (e.pointerType === "touch") return;      // a finger only counts while it is dragging
      s.ptr.x = e.clientX;
      s.ptr.y = e.clientY;
      s.ptr.on = true;
    };
    const gone = () => { s.ptr.on = false; };
    window.addEventListener("pointermove", track, { passive: true });
    document.documentElement.addEventListener("mouseleave", gone);

    // sleep (and stop costing GPU time) while the fan is scrolled out of view
    const io = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(([en]) => { s.vis = en.isIntersecting; if (s.vis) wake(); }, { rootMargin: "160px" });
    if (io) io.observe(root);
    else { s.vis = true; wake(); }

    const onMotion = () => { s.still = !!mq.matches; if (s.still) s.v = 0; wake(); };
    if (mq && mq.addEventListener) mq.addEventListener("change", onMotion);

    paint();
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      if (io) io.disconnect();
      if (mq && mq.removeEventListener) mq.removeEventListener("change", onMotion);
      grab.removeEventListener("pointerdown", down);
      grab.removeEventListener("pointermove", move);
      grab.removeEventListener("pointerup", end);
      grab.removeEventListener("pointercancel", end);
      grab.removeEventListener("lostpointercapture", end);
      window.removeEventListener("pointermove", track);
      document.documentElement.removeEventListener("mouseleave", gone);
      document.body.classList.remove("is-fan-grabbing");
    };
  }, []);

  const step = 360 / FAN_IDS.length;
  return (
    <Reveal as="div" variant="slow" className="fan-wrap" aria-hidden="true">
      <div className="fan" ref={rootRef}>
        <div className="fan__look" ref={lookRef}>
          <div className="fan__tilt">
            <div className="fan__spin" ref={spinRef}>
              {FAN_IDS.map((id, i) => {
                const p = wp(id);
                if (!p) return null;
                return (
                  <div className="fan__card" key={id} style={{ "--a": `${(i * step).toFixed(2)}deg` }}>
                    <div className="fan__face" style={{ backgroundImage: bgImg(p.image, coverPh(p.title, "card")) }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="fan__grab" data-cursor="drag" ref={grabRef} />
    </Reveal>
  );
}

function Work() {
  return (
    <>
      <section className="band band--black page-hero page-hero--work">
        <Reveal as="p" className="eyebrow eyebrow--onblack">
          <i className="eyebrow__ring" />
          Work
        </Reveal>
        <Reveal as="h1" className="headline page-hero__title" delay={80}>
          Branding, product, and film —
          <br />
          20+ real projects, 2020 — 2024.
        </Reveal>
        <Reveal as="p" className="hero__sub" delay={160}>
          A run of Panorbit client work — brand campaigns where I led the visual
          narrative and the team, and product sites/apps where I moved from
          senior designer to design lead. A few of the bigger names below,
          everything else in the archive.
        </Reveal>
        <ProjectFan />
      </section>
      <BigClients />
      <WorkArchive />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  GARAGE CTA — the toy-nerd side, one of his "things" (About page)    */
/* ------------------------------------------------------------------ */

// His own roles, as written in his Garage app profile
const THINGS = ["Visual Designer", "Diecast Collector", "LEGO Maker", "Artist"];
const RING_TEXT = "PEEK INSIDE MY GARAGE \u00b7 PEEK INSIDE MY GARAGE \u00b7 ";

function GarageCta({ setPage }) {
  const spinRef = useRef(null);
  const frameRef = useRef(null);
  const photoRef = useRef(null);

  useScrollFrame((y, vh) => {
    if (prefersReducedMotion()) return;
    // the ring turns a little with the page as you scroll, on top of its idle spin
    const spin = spinRef.current;
    if (spin) spin.style.transform = `rotate(${(y * 0.16).toFixed(2)}deg)`;
    // the photo drifts inside its frame, lagging the page by a few percent so it
    // reads as sitting just behind the card
    const frame = frameRef.current;
    const photo = photoRef.current;
    if (frame && photo) {
      const r = frame.getBoundingClientRect();
      const p = ((vh - r.top) / (vh + r.height)) * 2 - 1; // -1 as it enters, +1 as it leaves
      photo.style.transform = `translate3d(0, ${(p * 2.5).toFixed(2)}%, 0) scale(1.06)`;
    }
  });

  return (
    <section className="band band--black garage" id="garage">
      <div className="garage__grid">
        <div className="garage__copy">
          <Reveal as="div">
            <Eyebrow secondary="one of my things">Off The Clock</Eyebrow>
            <h2 className="headline garage__headline">
              I design digital experiences, collect stories, and build cool things
              <span>
                — one{"\u00a0"}<span className="accent-word">1:64</span> casting at a time.
              </span>
            </h2>
          </Reveal>
          <Reveal as="p" className="garage__lede" delay={80}>
            Off the clock I'm a toy nerd, the kind who built an app just to keep track of the
            collection. Tiny things keep me curious, and curiosity is half my job anyway.
            Diecast is just the loudest of my obsessions, so it got its own garage.
          </Reveal>
          <Reveal as="div" delay={120}>
            <p className="garage__label">A few of my things</p>
            <ul className="garage__things">
              {THINGS.map((t) => (
                <li key={t} className={`garage__thing${t === "Diecast Collector" ? " is-lit" : ""}`}>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="div" className="garage__actions" delay={160}>
            <a className="cta cta--solid" href={GARAGE_URL} target="_blank" rel="noreferrer" data-cursor="visit">
              <span>Peek into my garage</span>
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>
            <CTAButton variant="outline" onClick={() => setPage("contact")}>
              Or just say hi
            </CTAButton>
          </Reveal>
        </div>

        <Reveal as="div" variant="card" className="garage__side" delay={120}>
          <div className="garage__photo">
            <div className="garage__frame" ref={frameRef}>
              <img
                ref={photoRef}
                className="garage__img"
                src={DIECAST_PHOTO_DATA}
                alt="A blue diecast sports car with a big rear wing, parked on grid paper in front of a wall of collector patches"
                width="1400"
                height="1050"
                decoding="async"
                draggable={false}
              />
            </div>
            {/* the sticker on the photo's corner: a pointer-only twin of the button on the
                left, so it stays out of the tab order */}
            <a
              className="garage-badge"
              href={GARAGE_URL}
              target="_blank"
              rel="noreferrer"
              data-cursor="visit"
              tabIndex={-1}
              aria-hidden="true"
            >
              <span className="garage-badge__spin" ref={spinRef}>
                <svg className="garage-badge__ring" viewBox="0 0 240 240" focusable="false">
                  <defs>
                    <path id="garage-ring-path" d="M120 120m-98 0a98 98 0 1 1 196 0a98 98 0 1 1-196 0" />
                  </defs>
                  <text>
                    <textPath
                      href="#garage-ring-path"
                      xlinkHref="#garage-ring-path"
                      textLength="606"
                      lengthAdjust="spacing"
                    >
                      {RING_TEXT}
                    </textPath>
                  </text>
                </svg>
              </span>
              <span className="garage-badge__disc">
                <ArrowUpRight size={30} strokeWidth={1.75} />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                               */
/* ------------------------------------------------------------------ */

function About({ setPage }) {
  return (
    <>
      <section className="band band--black page-hero">
        <Reveal as="p" className="eyebrow eyebrow--onblack">
          <i className="eyebrow__ring" />
          About
        </Reveal>
        <Reveal as="h1" className="headline page-hero__title" delay={80}>
          Hi, I'm Vaibhav —
          <br />
          nice to meet you.
        </Reveal>
        <Reveal as="p" className="hero__sub" delay={160}>
          Design Lead at Panorbit, based in <span className="accent-word">Bangalore</span> —
          six-plus years turning design decisions into shipped products.
        </Reveal>
      </section>

      <section className="band band--white">
        <div className="about-bio-grid">
          <Reveal as="div" className="about-bio">
            <Eyebrow secondary="who i am">The Longer Version</Eyebrow>
            <h2 className="headline">Design lead, AI-forward, still sketches by hand.</h2>
            <p>
              I lead design at Panorbit, where I head up a multidisciplinary team and
              own projects end to end — from creative vision through to shipped
              product. Six-plus years in, I still enjoy the part most people skip:
              making sure a design decision actually ties back to the business goal
              it's meant to serve.
            </p>
            <p>
              I lean hard into generative AI as part of the process, not a
              replacement for it — using it to move faster through ideation,
              prototyping and the unglamorous parts of production, so the team's
              energy goes toward the decisions that actually need a human.
            </p>
            <p>
              Day to day, that means mentoring the team, tightening up how we work,
              and building systems that scale past a single project — all while
              keeping the person actually using the thing we're building at the
              center of it.
            </p>
          </Reveal>
          <Reveal as="div" className="about-portrait" delay={100} style={{ backgroundImage: slot("aboutPortrait") }} />
        </div>
      </section>

      <section className="band band--white">
        <Reveal as="div">
          <Eyebrow secondary="career so far">Experience</Eyebrow>
          <h2 className="headline">Where I've worked.</h2>
        </Reveal>
        <div className="timeline">
          {EXPERIENCE.map((e, i) => (
            <Reveal as="div" className="timeline__row" key={i} delay={i * 60}>
              <span className="timeline__year">{e.year}</span>
              <span className="timeline__role">{e.role}</span>
              <span className="timeline__place">{e.place}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band band--tint">
        <Reveal as="div">
          <Eyebrow secondary="the fun part">On My Shelf</Eyebrow>
          <h2 className="headline">A few things staring at me while I work.</h2>
        </Reveal>
        <div className="shelf">
          {SHELF.map((s, i) => (
            <Reveal as="div" variant="card" className="shelf__item" key={s.name} delay={i * 40}>
              <div className="shelf__item-image" style={{ backgroundImage: bgImg(s.image, s.dummy) }} />
              <span className="shelf__item-caption">{s.name}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <GarageCta setPage={setPage} />

      <section className="band band--white">
        <Reveal as="div">
          <Eyebrow secondary="what i bring">Capabilities</Eyebrow>
          <h2 className="headline">A tight set of skills.</h2>
        </Reveal>
        <div className="skills-grid">
          {[
            "UI/UX & product design",
            "Creative direction",
            "Branding & visual communication",
            "AI-assisted design workflows",
            "Team leadership & mentoring",
            "Illustration & photography",
          ].map(
            (s, i) => (
              <Reveal as="div" className="skills-grid__item" key={s} delay={i * 40}>
                {s}
              </Reveal>
            )
          )}
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT                                                             */
/* ------------------------------------------------------------------ */

function Contact() {
  return (
    <>
      <section className="band band--black page-hero page-hero--contact">
        <Reveal as="p" className="eyebrow eyebrow--onblack">
          <i className="eyebrow__ring" />
          Contact
        </Reveal>
        <Reveal as="h1" className="headline page-hero__title" delay={80}>
          Let's build
          <br />
          something worth shelving.
        </Reveal>
        <Reveal delay={160}>
          <a href="mailto:hello@vaibhavkumar.design" className="contact__email">
            hello@vaibhavkumar.design
            <ArrowUpRight size={26} strokeWidth={1.8} />
          </a>
        </Reveal>
      </section>

      <section className="band band--white contact-grid">
        <Reveal as="div" className="contact-card">
          <Eyebrow>Based in</Eyebrow>
          <p>Bangalore, India — open to opportunities everywhere.</p>
        </Reveal>
        <Reveal as="div" className="contact-card" delay={80}>
          <Eyebrow>Currently</Eyebrow>
          <p>Open to full-time UI/UX roles, and select freelance work.</p>
        </Reveal>
        <Reveal as="div" className="contact-card" delay={160}>
          <Eyebrow>Elsewhere</Eyebrow>
          <p>
            <a href="https://www.behance.net/shanupv23997" target="_blank" rel="noreferrer">Behance</a> ·{" "}
            <a href="https://instagram.com/vaibhav239" target="_blank" rel="noreferrer">Instagram</a> ·{" "}
            <a href="https://linkedin.com/in/shanu23997" target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </Reveal>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                              */
/* ------------------------------------------------------------------ */

function Footer({ setPage }) {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="footer">
      <div className="footer__based">
        <p>
          Based in <span className="accent-word">Bangalore</span>
          <br />
          and working worldwide.
        </p>
        <LiveClock label="Timezone" tz="GMT+5:30" />
      </div>

      <FitWord className="footer__wordmark" text="Vaibhav Kumar" />
      <p className="tagline-serif footer__tagline">A shelf full of ideas—</p>

      <div className="footer__grid">
        <div className="footer__col">
          {NAV_LINKS.map((l) => (
            <button key={l.id} onClick={() => setPage(l.id)}>
              {l.label}
            </button>
          ))}
        </div>

        <div className="footer__col footer__col--news">
          <span className="footer__col-title">Stay in the Loop</span>
          <p>Occasional notes on new work. No spam, no schedule.</p>
          {subscribed ? (
            <p className="footer__thanks">Thanks — you're on the list.</p>
          ) : (
            <form
              className="footer__form"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <input type="email" placeholder="Your email" required />
              <button type="submit" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>

        <div className="footer__col footer__col--social">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              <span>{s.name}</span>
              <ArrowRight size={14} />
            </a>
          ))}
        </div>
      </div>

      <div className="footer__bottom">
        <span>hello@vaibhavkumar.design</span>
        <a href="https://unsplash.com/?utm_source=vaibhav-portfolio&utm_medium=referral" target="_blank" rel="noreferrer">
          Photos via Unsplash
        </a>
        <span>© {new Date().getFullYear()} Vaibhav Kumar. All rights reserved.</span>
      </div>
    </footer>
  );
}

/* CLOSING + FOOTER REVEAL
   The closing panel is pinned (sticky) and the white footer slides up over it.
   The photo behind it zooms 1.39x -> 1x across the whole run, from the moment
   the panel enters the viewport until the end of the page. */
function FooterStage({ setPage, withCta }) {
  const wrapRef = useRef(null);
  const bgRef = useRef(null);

  useScrollFrame((y, vh) => {
    const wrap = wrapRef.current;
    const bg = bgRef.current;
    if (!wrap || !bg) return;
    const r = wrap.getBoundingClientRect();
    const p = clamp01((vh - r.top) / r.height);
    bg.style.transform = `scale(${mix(1.39, 1, p).toFixed(4)})`;
  });

  return (
    <div className="fstage" ref={wrapRef}>
      {withCta ? (
        <section className="closing">
          <div className="closing__bg" ref={bgRef} style={{ backgroundImage: slot("closingBg") }} />
          <div className="closing__shade" />
          <div className="closing__inner">
            <i className="closing__ring" />
            <Reveal as="h2" className="closing__headline">
              Got a project brewing?
              <span className="accent-word">Let's make it real.</span>
            </Reveal>
            <Reveal as="p" className="closing__sub" delay={80}>
              Tell me what you're building and I'll reply within a day, usually with a sketch.
            </Reveal>
            <Reveal as="div" className="closing__links" delay={140}>
              <button className="text-link" onClick={() => setPage("contact")}>
                get in touch
              </button>
              <button className="text-link" onClick={() => setPage("work")}>
                see the work
              </button>
            </Reveal>
          </div>
        </section>
      ) : null}
      <Footer setPage={setPage} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                 */
/* ------------------------------------------------------------------ */

export default function PortfolioSite() {
  const [page, setPageRaw] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useSmoothScroll(menuOpen);

  const setPage = useCallback((id) => {
    setPageRaw(id);
    setMenuOpen(false);
    requestAnimationFrame(() => smooth.jump(0));
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="site">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&family=Playfair+Display:wght@400;500&display=swap');

        :root{
          --black:#0b0b0a;
          --white:#ffffff;
          --tint:#f4f3ef;
          --card:#efeeea;
          --card-dark:#161614;
          --accent:#ff4400;
          --accent-soft:rgba(255,68,0,0.12);
        }

        .site{
          --ink:#111110;
          --muted:#6b6b67;
          --line: rgba(17,17,16,0.12);
          --paper: var(--white);
          background:var(--paper);
          color:var(--ink);
          font-family:'Inter',sans-serif;
          font-size:16px; line-height:1.55;
          -webkit-font-smoothing:antialiased;
          position:relative; overflow-x:clip;
        }
        html.lenis, html.lenis body{ height:auto; }
        html.lenis-smooth{ scroll-behavior:auto !important; }
        .site{ --gut:clamp(16px,2.1vw,36px); }
        .site *{ box-sizing:border-box; }
        /* resets sit at zero extra specificity so component classes (.cta, .faq__q, .archive__tab ...) always win */
        .site :where(button){ font-family:inherit; background:none; border:none; color:inherit; cursor:pointer; padding:0; }
        .site :where(a){ color:inherit; text-decoration:none; }
        .site :where(input){ font-family:inherit; }
        .site button:focus-visible, .site a:focus-visible{ outline:2px solid var(--accent); outline-offset:3px; }

        .accent-word{ color:var(--accent); }

        /* custom cursor: 24px dot that snaps to the pointer; the "visit" variant morphs on a spring */
        .cursor{
          position:fixed; top:0; left:0; z-index:300; pointer-events:none; opacity:0;
          transition:opacity 200ms ease; will-change:transform;
          transform:translate3d(-100px,-100px,0);
        }
        .cursor.is-on{ opacity:1; }
        .cursor__disc{
          position:absolute; left:0; top:0; width:24px; height:24px; margin:-12px 0 0 -12px;
          border-radius:50%; background:var(--accent); color:#fff;
          display:grid; place-items:center;
          transition:width ${SPRING.cursor.duration}ms ${SPRING.cursor.easing}, height ${SPRING.cursor.duration}ms ${SPRING.cursor.easing}, margin ${SPRING.cursor.duration}ms ${SPRING.cursor.easing};
        }
        .cursor__label{ grid-area:1 / 1; font-size:13px; font-weight:600; letter-spacing:0.08em; text-transform:uppercase; opacity:0; transition:opacity 160ms ease; }
        .cursor[data-variant="visit"] .cursor__disc{ width:112px; height:112px; margin:-56px 0 0 -56px; }
        .cursor[data-variant="visit"] .cursor__label--visit{ opacity:1; transition-delay:140ms; }
        /* over the Work-hero fan: a smaller disc that says "Drag" and tightens while the fan is held */
        .cursor[data-variant="drag"] .cursor__disc{ width:92px; height:92px; margin:-46px 0 0 -46px; }
        .cursor[data-variant="drag"] .cursor__label--drag{ opacity:1; transition-delay:140ms; }
        body.is-fan-grabbing .cursor[data-variant="drag"] .cursor__disc{ width:68px; height:68px; margin:-34px 0 0 -34px; }
        body.cursor-none-active, body.cursor-none-active *{ cursor:none !important; }

        /* ---------- typography ---------- */
        .headline{
          font-family:'Inter',sans-serif; font-weight:700; letter-spacing:-0.04em;
          margin:0; color:var(--ink); line-height:1.04; font-optical-sizing:auto;
        }
        .tagline-serif{
          font-family:'Playfair Display',serif; font-style:normal; font-weight:400; letter-spacing:-0.02em; color:var(--ink); margin:0;
        }
        .eyebrow{
          display:inline-flex; align-items:center; gap:9px;
          font-size:12px; font-weight:600; letter-spacing:0.13em; text-transform:uppercase;
          color:var(--muted); margin-bottom:18px;
        }
        .eyebrow__ring{ width:8px; height:8px; border-radius:50%; border:2px solid var(--accent); flex:none; }
        .eyebrow__sep{ width:1px; height:11px; background:var(--line); }
        .eyebrow__secondary{ color:var(--muted); font-weight:500; text-transform:none; letter-spacing:0.02em; font-size:12px; }
        .eyebrow--onblack{ color:#a19d95; }

        .text-link{
          font-size:14px; text-decoration:underline; text-decoration-color:var(--line);
          text-underline-offset:4px; display:inline-flex; align-items:center; gap:6px;
          transition:color 200ms ease, text-decoration-color 200ms ease;
        }
        .text-link:hover{ color:var(--accent); text-decoration-color:var(--accent); }

        /* ---------- bands (section wrapper that sets the colour context) ---------- */
        .band{ padding:110px clamp(20px,4vw,56px); background:var(--paper); border-top:1px solid var(--line); }
        .band--white{ --ink:#111110; --muted:#6b6b67; --line:rgba(17,17,16,0.12); --paper:var(--white); }
        .band--tint{ --ink:#111110; --muted:#6b6b67; --line:rgba(17,17,16,0.10); --paper:var(--tint); }
        .band--black{ --ink:#f4f3f0; --muted:#a19d95; --line:rgba(255,255,255,0.14); --paper:var(--black); color:var(--ink); }
        .band--black .text-link:hover{ color:var(--accent); }

        /* ---------- nav ---------- */
        .nav{
          position:fixed; top:0; left:0; right:0; z-index:80;
          display:grid; grid-template-columns:1fr auto 1fr; align-items:center;
          padding:clamp(14px,1.9vw,26px) clamp(16px,2vw,34px);
          pointer-events:none;
          animation:navIn 900ms ease-out 2000ms both;
        }
        .nav > *{ pointer-events:auto; }
        .nav__socials{ display:flex; gap:clamp(10px,1.2vw,18px); }
        .nav__social{ font-size:12px; font-weight:600; letter-spacing:0.04em; color:var(--accent); transition:opacity 200ms ease; }
        .nav__social:hover{ opacity:0.6; }
        .nav__logo{ font-weight:800; font-size:clamp(17px,1.35vw,22px); color:var(--accent); justify-self:center; letter-spacing:-0.04em; white-space:nowrap; }
        @media (max-width:364px){ .nav__logo-last{ display:none; } }
        .hamburger{ justify-self:end; display:flex; align-items:center; padding:8px 0 8px 8px; }
        .hamburger__icon{ position:relative; width:28px; height:14px; display:block; }
        .hamburger__icon i{
          position:absolute; right:0; height:2px; width:28px; background:var(--accent); font-style:normal;
          transition:transform 590ms cubic-bezier(.5,0,.2,1), top 590ms cubic-bezier(.5,0,.2,1);
        }
        .hamburger__icon i:first-child{ top:0; }
        .hamburger__icon i:last-child{ top:12px; }
        .hamburger.is-open .hamburger__icon i{ top:6px; transition-delay:85ms; }
        .hamburger.is-open .hamburger__icon i:first-child{ transform:rotate(45deg); }
        .hamburger.is-open .hamburger__icon i:last-child{ transform:rotate(-45deg); }
        @media (max-width:640px){ .nav__social{ font-size:11px; } }

        /* ---------- menu: glass panel that grows down from the top edge ---------- */
        .menu{ position:fixed; inset:0; z-index:70; visibility:hidden; pointer-events:none; transition:visibility 0s linear ${SPRING.menu.duration}ms; }
        .menu.is-open{ visibility:visible; pointer-events:auto; transition-delay:0s; }
        .menu__panel{
          position:absolute; inset:0; background:rgba(11,11,10,0.82);
          -webkit-backdrop-filter:blur(18px); backdrop-filter:blur(18px);
          transform-origin:50% 0; transform:scaleY(0);
          transition:transform ${SPRING.menu.duration}ms ${SPRING.menu.easing};
        }
        .menu.is-open .menu__panel{ transform:scaleY(1); }
        .menu__content{
          position:relative; height:100%; display:grid; grid-template-columns:1fr 1fr; gap:24px;
          padding:clamp(84px,12vh,120px) clamp(16px,2vw,34px) 40px;
          opacity:0; transition:opacity 260ms ease-out;
        }
        .menu.is-open .menu__content{ opacity:1; transition:opacity ${SPRING.menu.duration}ms ${SPRING.menu.easing}; }
        .menu__info{ color:#fff; font-size:clamp(22px,2.4vw,44px); line-height:1.08; letter-spacing:-0.035em; font-weight:500; }
        .menu__info p{ margin:0 0 26px; max-width:11em; }
        .menu__side{ justify-self:end; display:flex; flex-direction:column; align-items:flex-end; gap:clamp(18px,3vh,36px); }
        .menu__links{ display:flex; flex-direction:column; align-items:flex-end; }
        .menu__link{ font-size:clamp(40px,5.6vw,104px); font-weight:500; letter-spacing:-0.05em; line-height:0.98; color:#fff; text-align:right; transition:color 200ms ease; }
        .menu__link:hover{ color:var(--accent); }
        .menu__small{ display:flex; flex-direction:column; align-items:flex-end; gap:6px; font-size:clamp(14px,1.05vw,18px); color:#fff; }
        .menu__small a{ transition:color 200ms ease; }
        .menu__small a:hover{ color:var(--accent); }
        @media (max-width:760px){
          .menu__content{ grid-template-columns:1fr; align-content:start; }
          .menu__side{ justify-self:start; align-items:flex-start; }
          .menu__links, .menu__small{ align-items:flex-start; }
          .menu__link{ text-align:left; }
        }
        .clock{ display:flex; flex-direction:column; gap:4px; }
        .clock__time{ font-weight:500; letter-spacing:-0.03em; font-size:clamp(26px,2.4vw,44px); color:#f4f3f0; font-variant-numeric:tabular-nums; }
        .clock__label{ font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:#8c8881; }

        /* ---------- buttons ---------- */
        .cta{
          display:inline-flex; align-items:center; gap:10px; padding:15px 24px; border-radius:999px;
          font-size:14px; font-weight:600;
          transition:transform 250ms cubic-bezier(.16,.8,.24,1), background 250ms ease, color 250ms ease, border-color 250ms ease;
        }
        .cta--solid{ background:var(--accent); color:#fff; }
        .cta--solid:hover{ transform:translateY(-2px); background:#e03c00; }
        .cta--outline{ border:1px solid rgba(255,255,255,0.24); color:#f4f3f0; }
        .cta--outline:hover{ border-color:var(--accent); color:var(--accent); transform:translateY(-2px); }

        /* ---------- cta rows ---------- */
        .cta-row{
          display:flex; align-items:center; justify-content:center; gap:22px; flex-wrap:wrap;
          text-align:center; padding:56px clamp(20px,4vw,56px); border-top:1px solid var(--line);
          background:var(--white); --ink:#111110; --muted:#6b6b67; --line:rgba(17,17,16,0.12);
        }
        .cta-row__links{ display:flex; align-items:center; gap:16px; }
        .cta-row__dot{ width:8px; height:8px; border-radius:50%; background:var(--accent); }
        .cta-row__sep{ width:1px; height:14px; background:var(--line); }

        /* ---------- load sequence + hero ---------- */
        @keyframes navIn{ from{ opacity:0; } to{ opacity:1; } }
        @keyframes heroScale{ from{ transform:scale(1.6); } to{ transform:scale(1); } }
        @keyframes heroFade{ from{ opacity:0; } to{ opacity:1; } }
        @keyframes wordIn{ from{ transform:scale(0.5); } to{ transform:scale(1); } }
        @keyframes rise{ from{ opacity:0.001; transform:translateY(100px); } to{ opacity:1; transform:translateY(0); } }
        @keyframes popUp{ from{ opacity:0.001; transform:translateY(300px); } to{ opacity:1; transform:translateY(0); } }
        @keyframes plusY{ from{ opacity:0; transform:translateY(300px); } to{ opacity:1; transform:translateY(0); } }
        @keyframes plusXL{ from{ opacity:0; transform:translateX(-367px); } to{ opacity:1; transform:translateX(0); } }
        @keyframes plusXR{ from{ opacity:0; transform:translateX(367px); } to{ opacity:1; transform:translateX(0); } }

        .hero{ position:relative; height:max(100svh,720px); overflow:hidden; background:var(--black); color:#fff; }
        .hero__panel{ position:absolute; inset:0; z-index:0; transform-origin:50% 50%; will-change:transform,opacity; }
        .hero__img{
          position:absolute; inset:0; background-size:cover; background-position:center; transform-origin:50% 50%;
          animation:heroScale 2000ms cubic-bezier(.5,.26,.31,1.01) 300ms both, heroFade 700ms ease-out 300ms both;
        }
        @media (max-width:760px){ .hero__img{ background-image:var(--hero-m) !important; background-position:var(--hero-m-pos, center); } }
        .hero__shade{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(11,11,10,0.55), rgba(11,11,10,0.16) 36%, rgba(11,11,10,0.16) 64%, rgba(11,11,10,0.42)); }
        .hero__content{
          position:relative; z-index:3; height:100%; display:flex; flex-direction:column; justify-content:space-between;
          padding:clamp(88px,12vh,124px) clamp(16px,2.1vw,36px) 0; will-change:transform,opacity;
        }
        .hero__top{ display:flex; justify-content:space-between; align-items:flex-start; gap:24px; }
        .hero__headline{ margin:0; color:#fff; font-weight:500; font-size:clamp(30px,3.15vw,60px); line-height:1.04; letter-spacing:-0.035em; }
        .hero__lede{ display:flex; align-items:flex-start; gap:12px; margin:22px 0 0; max-width:380px; color:#fff; font-size:clamp(14px,1vw,18px); line-height:1.35; }
        .hero__lede .eyebrow__ring{ margin-top:5px; }
        .hero__cta{ display:inline-block; margin-top:24px; }
        .hero__tagline{ margin:0; color:#fff; font-size:clamp(28px,3.2vw,62px); line-height:0.98; letter-spacing:-0.02em; text-align:right; max-width:7.4em; text-wrap:balance; }
        .hero__wordmark{
          margin:0 0 0.03em; color:var(--accent); font-weight:800; letter-spacing:-0.055em; white-space:nowrap;
          position:relative; left:-0.028em; font-size:calc((100vw - 2 * var(--gut)) * 0.155); line-height:0.74; text-align:center; user-select:none;
          animation:wordIn 1300ms ${SPRING.word.easing} 400ms both;
        }
        .hero__sub{ color:#c9c6bf; max-width:420px; margin:0 0 22px; font-size:15px; }
        /* hidden 100px copy of a wordmark, measured by FitWord; scaled to nothing so it can never add scroll width */
        .fitword__probe{ position:absolute; left:0; top:0; transform:scale(0); transform-origin:0 0; visibility:hidden; pointer-events:none; white-space:nowrap; font-size:100px; line-height:1; letter-spacing:-0.055em; }
        .rise{ animation:rise 1320ms cubic-bezier(.22,1,.36,1) var(--d,1000ms) both; }
        .pop{ animation:popUp ${SPRING.pop.duration}ms ${SPRING.pop.easing} 2200ms both; }
        @media (max-width:760px){ .hero__top{ flex-direction:column; } .hero__tagline{ text-align:left; } }
        @media (prefers-reduced-motion: reduce){
          .nav, .hero__img, .hero__wordmark, .rise, .pop, .plusgrid i{ animation:none !important; }
        }

        /* ---------- registration marks ---------- */
        .plusgrid{ position:absolute; inset:0; z-index:2; pointer-events:none; overflow:hidden; }
        .stage .plusgrid{ z-index:0; }
        .plusgrid i{ position:absolute; width:11px; height:11px; margin:-5px 0 0 -5px; }
        .plusgrid i::before, .plusgrid i::after{ content:""; position:absolute; background:rgba(244,243,240,0.8); }
        .plusgrid i::before{ left:0; right:0; top:5px; height:1px; }
        .plusgrid i::after{ top:0; bottom:0; left:5px; width:1px; }
        .plusgrid.is-anim i{ animation-duration:1400ms; animation-timing-function:cubic-bezier(.19,1,.22,1); animation-fill-mode:both; animation-name:plusY; }
        .plusgrid.is-anim i[data-c="0"]{ animation-name:plusXL; }
        .plusgrid.is-anim i[data-c="3"]{ animation-name:plusXR; }

        /* ---------- marquee ---------- */
        .marquee{ overflow:hidden; margin-top:22px; -webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); }
        .marquee__track{ display:flex; width:max-content; gap:44px; animation:marquee var(--dur,22s) linear infinite; }
        .marquee__item{ display:flex; align-items:center; gap:44px; font-family:'Inter',sans-serif; font-weight:700; font-size:15px; letter-spacing:0.04em; text-transform:uppercase; color:var(--muted); white-space:nowrap; }
        .marquee__dot{ width:5px; height:5px; border-radius:50%; background:var(--accent); }
        @keyframes marquee{ from{ transform:translateX(0);} to{ transform:translateX(-50%);} }
        @media (prefers-reduced-motion: reduce){ .marquee__track{ animation:none; } }
        .mentions__label{ margin:64px 0 0; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:var(--muted); }
        .mentions__note{ text-transform:none; letter-spacing:0; opacity:0.6; }

        /* ---------- sticky intro + converging image pairs ---------- */
        .stage{ position:relative; background:var(--black); color:#fff; }
        .stage__sticky{ position:sticky; top:0; height:100vh; overflow:hidden; display:flex; align-items:center; justify-content:center; z-index:1; }
        .stage__promo{ position:absolute; inset:0; margin:auto; width:58vw; height:83vh; background-size:cover; background-position:center; transform-origin:50% 50%; will-change:transform; }
        .stage__headline{ position:relative; z-index:3; margin:0; text-align:center; color:#fff; font-weight:700; font-size:clamp(38px,5.2vw,100px); line-height:1.02; letter-spacing:-0.045em; }
        .stage__pairs{ position:relative; z-index:4; height:121.9vw; pointer-events:none; }
        .pair{ position:absolute; top:calc(var(--t) * 1vw); width:18.4vw; aspect-ratio:353/535; background-size:cover; background-position:center; will-change:transform; }
        .pair--tall{ aspect-ratio:353/700; }
        .pair--l{ left:5.1vw; }
        .pair--r{ right:5.1vw; }
        @media (max-width:820px){
          .stage .plusgrid{ display:none; }
          .stage__promo{ width:88vw; height:62vh; }
          /* the intro photos on a phone: two wide columns that slide in from the screen edges
             (same rhythm as desktop, 1.96x the size). overflow:hidden keeps the slide from
             ever making the page scroll sideways, even on browsers without overflow:clip */
          .stage__pairs{ height:232vw; overflow:hidden; }
          .pair{ width:36vw; top:calc(var(--t) * 1.96vw); }
          .pair--l{ left:4vw; }
          .pair--r{ right:4vw; }
        }

        /* ---------- project highlights: sticky card stack ---------- */
        .pstack{ position:relative; background:#000; }
        .pcard{ position:sticky; top:0; display:block; height:100vh; overflow:hidden; color:#fff; background:#000; }
        .pcard__img{ position:absolute; inset:0; background-size:cover; background-position:center; transform-origin:50% 50%; will-change:transform; }
        .pcard__shade{ position:absolute; inset:0; background:linear-gradient(180deg, rgba(0,0,0,0.5), rgba(0,0,0,0) 42%); }
        .pcard__head{
          position:relative; z-index:2; display:grid; grid-template-columns:auto 1fr auto; column-gap:clamp(14px,1.5vw,28px); align-items:center;
          padding:clamp(84px,12vh,128px) clamp(16px,1.3vw,28px) 0;
        }
        .pcard__title{ margin:0; font-weight:500; font-size:clamp(28px,3.4vw,66px); letter-spacing:-0.045em; line-height:1; }
        .pcard__line{ height:1px; background:rgba(255,255,255,0.55); }
        .pcard__client{ font-size:clamp(13px,0.9vw,16px); }
        .pcard__sub{ grid-column:1; margin:10px 0 0; font-size:clamp(14px,1vw,18px); }
        @media (max-width:640px){ .pcard__head{ grid-template-columns:1fr; row-gap:8px; } .pcard__line{ display:none; } }

        /* ---------- stats ---------- */
        .stats__headline{ font-size:clamp(24px,3.2vw,38px); max-width:640px; color:#f4f3f0; }
        .stats__grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:28px; margin-top:64px; padding-top:36px; border-top:1px solid var(--line); }
        .stats__item{ display:flex; flex-direction:column; gap:8px; }
        .stats__value{ font-family:'Inter',sans-serif; font-weight:800; font-size:clamp(32px,4vw,48px); color:#f4f3f0; }
        .stats__label{ font-size:13px; color:var(--muted); }
        @media (max-width:760px){ .stats__grid{ grid-template-columns:repeat(2,1fr); } }

        /* ---------- services (numbered rows) ---------- */
        .services__headline{ font-size:clamp(72px,15.5vw,300px); line-height:0.9; letter-spacing:-0.055em; font-weight:800; text-transform:lowercase; transform-origin:0 50%; will-change:transform; }
        .services__sub{ color:var(--muted); font-size:clamp(18px,2vw,38px); font-weight:500; line-height:1.15; letter-spacing:-0.03em; max-width:22em; margin:18px 0 72px; }
        .services__list{ display:flex; flex-direction:column; }
        .service-row{ display:grid; grid-template-columns:70px 260px 1fr; gap:24px; align-items:baseline; padding:30px 0; border-top:1px solid var(--line); }
        .services__list .reveal:last-child{ border-bottom:1px solid var(--line); }
        .service-row__n{ font-family:'Inter',sans-serif; font-weight:700; font-size:13px; color:var(--accent); }
        .service-row__title{ font-family:'Inter',sans-serif; font-weight:800; font-size:clamp(22px,2.6vw,30px); display:flex; align-items:center; gap:14px; }
        .service-row__dash{ width:36px; height:2px; background:var(--accent); }
        .service-row__body{ color:var(--muted); max-width:480px; }
        @media (max-width:760px){ .service-row{ grid-template-columns:1fr; gap:8px; } }

        /* ---------- bento ---------- */
        .bento{ display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:56px; }
        .bento__card{ background:var(--card); border-radius:18px; padding:28px; display:flex; flex-direction:column; justify-content:flex-end; gap:8px; position:relative; overflow:hidden; min-height:170px; }
        .bento__card h4{ font-family:'Inter',sans-serif; font-weight:800; font-size:19px; margin:0; }
        .bento__card p{ color:var(--muted); font-size:14px; margin:0; }
        .bento__card--tall{ grid-row:span 2; min-height:100%; justify-content:flex-end; }
        .bento__card--photo-a{ background-size:cover; background-position:center; }
        .bento__card--photo-b{ background-size:cover; background-position:center; }
        .bento__card--photo-c{ background-size:cover; background-position:center; }
        /* text on a photo: a scrim underneath, white copy on top (works for any photo) */
        .bento__card--photo-a, .bento__card--photo-b, .bento__card--photo-c{ isolation:isolate; color:#fff; }
        .bento__card--photo-a::before, .bento__card--photo-b::before, .bento__card--photo-c::before{ content:""; position:absolute; inset:0; z-index:-1; pointer-events:none; }
        .bento__card--photo-a::before, .bento__card--photo-b::before{ background:linear-gradient(180deg, rgba(11,11,10,0.08) 18%, rgba(11,11,10,0.78)); }
        .bento__card--photo-c::before{ background:rgba(11,11,10,0.52); }
        .bento__card--photo-a p, .bento__card--photo-b p, .bento__card--photo-c p{ color:rgba(255,255,255,0.88); }
        .bento__ring{ width:34px; height:34px; border-radius:50%; border:2px solid var(--accent); margin-bottom:10px; }
        .bento__card--orange{ background:var(--accent); color:#fff; justify-content:center; }
        .bento__card--orange p{ color:rgba(255,255,255,0.85); }
        .bento__card--icon{ justify-content:center; gap:10px; }
        .bento__pill{ align-self:flex-start; font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; background:var(--accent-soft); color:var(--accent); padding:6px 12px; border-radius:999px; }
        .bento__quote{ font-family:'Inter',sans-serif; font-weight:700; font-size:18px; color:var(--ink) !important; }
        .bento__card--stat{ justify-content:center; }
        .bento__stat{ font-family:'Inter',sans-serif; font-weight:800; font-size:38px; color:var(--accent); }
        .bento__stars{ color:var(--accent); font-size:16px; letter-spacing:2px; }
        .bento__card--art{ background:linear-gradient(155deg,#efefec,#dfded8); }
        @media (max-width:900px){ .bento{ grid-template-columns:repeat(2,1fr); } .bento__card--tall{ grid-row:auto; min-height:220px; } }
        @media (max-width:560px){ .bento{ grid-template-columns:1fr; } }

        /* ---------- process ---------- */
        .process{ display:grid; grid-template-columns:1.1fr 0.9fr; gap:64px; align-items:center; }
        .process__steps{ margin-top:40px; display:flex; flex-direction:column; }
        .process__step{ display:grid; grid-template-columns:44px 1fr; gap:18px; padding:22px 0; border-top:1px solid var(--line); }
        .process__step h4{ font-family:'Inter',sans-serif; font-weight:800; font-size:18px; margin:0 0 6px; }
        .process__step p{ color:var(--muted); margin:0; font-size:14px; }
        .process__n{ font-family:'Inter',sans-serif; font-weight:800; color:var(--accent); font-size:15px; }
        .process__visual{ border-radius:20px; overflow:hidden; min-height:420px; position:relative; background:#e9e6de; }
        .process__visual-inner{ position:absolute; inset:0; background-size:cover; background-position:center; }
        @media (max-width:860px){ .process{ grid-template-columns:1fr; } .process__visual{ min-height:280px; } }

        /* ---------- faq ---------- */
        .faq__sub{ color:var(--muted); margin:14px 0 56px; max-width:480px; }
        .faq{ display:grid; grid-template-columns:1.4fr 1fr; gap:56px; }
        .faq__item{ border-top:1px solid var(--line); }
        .faq__list .reveal:last-child{ border-bottom:1px solid var(--line); }
        .faq__q{ width:100%; display:flex; align-items:center; justify-content:space-between; gap:18px; padding:22px 0; text-align:left; font-size:17px; font-weight:500; }
        .faq__icon{ flex:none; transition:transform 300ms cubic-bezier(.16,.8,.24,1); color:var(--accent); }
        .faq__icon.is-open{ transform:rotate(45deg); }
        .faq__a{ max-height:0; overflow:hidden; transition:max-height 350ms ease; }
        .faq__a.is-open{ max-height:200px; }
        .faq__a p{ color:var(--muted); padding:0 0 22px; margin:0; max-width:520px; }
        .faq__aside{ background:var(--card); border-radius:18px; padding:28px; height:fit-content; }
        .faq__aside-visual{ height:150px; border-radius:12px; margin-bottom:20px; background-size:cover; background-position:center; }
        .faq__aside h4{ font-family:'Inter',sans-serif; font-weight:800; margin:0 0 8px; }
        .faq__aside p{ color:var(--muted); font-size:14px; margin:0 0 16px; }
        @media (max-width:860px){ .faq{ grid-template-columns:1fr; } }

        /* ---------- testimonials ---------- */
        .testimonials{ display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin-top:56px; }
        .testimonial-card{ background:var(--white); border-radius:16px; padding:26px; display:flex; flex-direction:column; gap:18px; }
        .testimonial-card__mark{ font-family:'Playfair Display',serif; font-size:36px; color:var(--accent); line-height:0.6; }
        .testimonial-card p{ font-size:14px; color:var(--ink); margin:0; flex:1; }
        .testimonial-card__person{ display:flex; align-items:center; gap:12px; padding-top:14px; border-top:1px solid var(--line); }
        .testimonial-card__avatar{ width:40px; height:40px; border-radius:50%; background-size:cover; background-position:center; flex:none; }
        .testimonial-card__person-text{ display:flex; flex-direction:column; gap:2px; }
        .testimonial-card__name{ font-weight:700; font-size:14px; }
        .testimonial-card__role{ font-size:12px; color:var(--muted); }
        @media (max-width:900px){ .testimonials{ grid-template-columns:repeat(2,1fr); } }
        @media (max-width:560px){ .testimonials{ grid-template-columns:1fr; } }

        /* ---------- journal ---------- */
        .journal{ display:grid; grid-template-columns:repeat(3,1fr); gap:24px; margin-top:56px; }
        .journal-card__image{ height:190px; border-radius:14px; margin-bottom:18px; background-size:cover; background-position:center; }
        .journal-card__date{ font-size:11px; letter-spacing:0.08em; text-transform:uppercase; color:var(--accent); font-weight:700; }
        .journal-card h4{ font-family:'Inter',sans-serif; font-weight:800; font-size:19px; margin:10px 0 8px; }
        .journal-card p{ color:var(--muted); font-size:14px; margin:0; }
        @media (max-width:860px){ .journal{ grid-template-columns:1fr; } }

        /* ---------- closing panel (pinned) + footer (slides up over it) ---------- */
        .fstage{ position:relative; background:#fff; }
        .closing{ position:sticky; top:0; z-index:1; height:100vh; overflow:hidden; display:flex; align-items:center; justify-content:center; text-align:center; color:#fff; background:#0b0b0a; }
        .closing__bg{ position:absolute; inset:0; background-size:cover; background-position:center; filter:grayscale(1); transform-origin:50% 50%; will-change:transform; }
        .closing__shade{ position:absolute; inset:0; background:rgba(0,0,0,0.42); }
        .closing__inner{ position:relative; z-index:2; display:flex; flex-direction:column; align-items:center; gap:22px; padding:0 20px; }
        .closing__ring{ width:16px; height:16px; border-radius:50%; border:3px solid var(--accent); margin-bottom:-8px; }
        .closing__headline{ margin:0; font-weight:600; font-size:clamp(34px,5.6vw,108px); line-height:1; letter-spacing:-0.045em; color:#fff; }
        .closing__headline .accent-word{ display:block; }
        .closing__sub{ margin:0; max-width:420px; font-size:clamp(14px,1.05vw,19px); line-height:1.4; color:rgba(255,255,255,0.88); }
        .closing__links{ display:flex; gap:clamp(20px,2.4vw,44px); }
        .closing__links .text-link{ color:#fff; font-size:clamp(15px,1.15vw,21px); text-decoration-color:rgba(255,255,255,0.45); }
        .closing__links .text-link:hover{ color:var(--accent); text-decoration-color:var(--accent); }

        .footer{
          position:relative; z-index:2; background:#fff; --ink:#111110; --muted:#6b6b67; --line:rgba(17,17,16,0.12);
          color:var(--ink); padding:0 clamp(16px,2.1vw,36px); overflow:hidden;
        }
        .footer__based{ display:flex; justify-content:flex-end; align-items:flex-start; gap:clamp(24px,4vw,72px); padding-top:clamp(28px,4vw,56px); }
        .footer__based p{ margin:0; font-size:clamp(15px,1.2vw,20px); line-height:1.3; text-align:right; }
        .footer .clock__time{ color:var(--ink); }
        .footer .clock__label{ color:var(--muted); }
        .footer__wordmark{ margin:clamp(0px,1vw,14px) 0 0; color:var(--accent); font-weight:800; letter-spacing:-0.055em; white-space:nowrap; position:relative; left:-0.028em; font-size:calc((100vw - 2 * var(--gut)) * 0.155); line-height:0.78; text-align:center; user-select:none; }
        .footer__tagline{ margin:clamp(8px,1.2vw,20px) 0 clamp(36px,5vw,84px); color:var(--ink); font-size:clamp(28px,4vw,72px); line-height:1; letter-spacing:-0.02em; text-align:center; }
        .footer__grid{ display:grid; grid-template-columns:1fr 1.2fr 1fr; border-top:1px solid var(--line); border-bottom:1px solid var(--line); margin:0 calc(-1 * clamp(16px,2.1vw,36px)); }
        .footer__col{ display:flex; flex-direction:column; gap:12px; padding:clamp(20px,2vw,32px) clamp(16px,2.1vw,36px); }
        .footer__col + .footer__col{ border-left:1px solid var(--line); }
        .footer__col button, .footer__col a{ font-size:clamp(15px,1.05vw,18px); color:var(--ink); display:flex; align-items:center; justify-content:space-between; gap:10px; width:100%; text-align:left; transition:color 200ms ease; }
        .footer__col button{ width:fit-content; }
        .footer__col button:hover, .footer__col a:hover{ color:var(--accent); }
        .footer__col a svg{ color:var(--accent); flex:none; }
        .footer__col--news{ background:#f4f3ef; }
        .footer__col-title{ font-size:clamp(20px,1.7vw,30px); font-weight:500; letter-spacing:-0.03em; }
        .footer__col--news p{ margin:0; font-size:13px; line-height:1.45; color:var(--muted); max-width:32ch; }
        .footer__form{ display:flex; align-items:center; border-bottom:1px solid rgba(17,17,16,0.25); padding-bottom:8px; margin-top:auto; }
        .footer__form input{ background:none; border:none; color:var(--ink); font-size:14px; flex:1; outline:none; }
        .footer__form input::placeholder{ color:#8c8881; }
        .footer__form button{ width:auto; color:var(--accent); }
        .footer__thanks{ color:var(--accent) !important; font-size:13px; margin-top:auto !important; }
        .footer__bottom{ display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; padding:24px 0 28px; font-size:12px; color:var(--muted); }
        .footer__bottom a{ color:inherit; text-decoration:underline; text-underline-offset:3px; transition:color 200ms ease; }
        .footer__bottom a:hover{ color:var(--accent); }
        @media (max-width:820px){
          .footer__grid{ grid-template-columns:1fr; }
          .footer__col + .footer__col{ border-left:none; border-top:1px solid var(--line); }
          .footer__based{ justify-content:space-between; }
          .footer__based p{ text-align:left; }
        }

        /* ---------- page hero ---------- */
        .page-hero{ padding-top:160px; padding-bottom:80px; }
        .page-hero__title{ font-size:clamp(38px,6vw,68px); color:#f4f3f0; margin-top:6px; }

        /* work hero: the 3D fan of project covers (from titarvl.framer.website, motion spec 12).
           Every length is the original pixel number times --u, so the whole thing scales from
           one value: --fw, the width of the original 678 x 363 stage. */
        .page-hero--work{ position:relative; }
        .fan-wrap{
          --fw:clamp(380px,35vw,660px); --u:calc(var(--fw) / 678);
          position:absolute; right:calc(clamp(20px,4vw,56px) - var(--fw) * 0.101); bottom:calc(var(--fw) * -0.097);
          width:var(--fw); height:calc(363 * var(--u)); z-index:3; pointer-events:none;
        }
        .fan{ position:absolute; inset:0; transform-style:preserve-3d; transform:perspective(calc(1200 * var(--u))); }
        .fan__look{ position:absolute; inset:0; transform-style:preserve-3d; will-change:transform; }  /* leans toward the pointer (set from JS) */
        .fan__tilt{ position:absolute; inset:0; transform-style:preserve-3d; transform:scale(0.8) rotate(-20deg) rotateX(-40deg); }
        .fan__spin{ position:absolute; inset:0; transform-style:preserve-3d; will-change:transform; transform:rotateY(-45deg); }
        /* the angle is set from JS (ProjectFan); this is only the pose before it runs */
        /* invisible disc over the fan: it takes the pointer so the fan can be grabbed, and
           leaves everything round it clickable. pan-y lets a vertical swipe still scroll. */
        .fan__grab{
          position:absolute; left:calc(50% - var(--fw) * 0.023); top:calc(50% + var(--fw) * 0.031); width:calc(var(--fw) * 0.84); height:calc(var(--fw) * 0.84);
          transform:translate(-50%,-50%); border-radius:50%;
          pointer-events:auto; cursor:grab; touch-action:pan-y;
          user-select:none; -webkit-user-select:none; -webkit-tap-highlight-color:transparent;
        }
        .fan__grab.is-grabbing{ cursor:grabbing; }
        .fan__card{
          position:absolute; top:0; left:calc(351.5 * var(--u)); width:calc(314 * var(--u)); height:100%;
          padding-left:calc(24 * var(--u)); box-sizing:border-box;
          transform-origin:0 50%; transform:rotateY(var(--a));
        }
        .fan__face{
          width:100%; height:100%; border-radius:calc(8 * var(--u)); background-color:#1c1c1a;
          background-size:cover; background-position:center; box-shadow:0 0 0 1px rgba(255,255,255,0.1);
        }
        @media (min-width:981px){ .page-hero--work .page-hero__title{ font-size:clamp(34px,4.7vw,68px); } }
        @media (max-width:980px){
          .fan-wrap{ --fw:min(92vw,520px); position:relative; right:auto; bottom:auto; margin:calc(var(--fw) * 0.3) auto calc(var(--fw) * -0.1); }
        }
        @media (prefers-reduced-motion: reduce){ .fan__spin{ transform:rotateY(-25deg); } }
        .page-hero--contact .contact__email{
          display:inline-flex; align-items:center; gap:14px; margin-top:36px;
          font-family:'Inter',sans-serif; font-weight:800; font-size:clamp(20px,2.6vw,28px);
          color:var(--accent); border-bottom:1px solid rgba(255,255,255,0.2); padding-bottom:8px;
        }
        .page-hero--contact .contact__email:hover{ border-color:var(--accent); }

        /* ---------- big clients hover list ---------- */
        .bigclients{ position:relative; }
        .bigclients__head{ text-align:center; }
        .bigclients__head .eyebrow{ justify-content:center; }
        .bigclients__list{
          max-width:820px; margin:56px auto 0; display:flex; flex-direction:column; align-items:center;
        }
        .bigclients__row{
          display:flex; flex-direction:column; align-items:center; gap:6px;
          width:100%; padding:22px 0; text-align:center;
          transition:padding 300ms cubic-bezier(.16,.8,.24,1);
        }
        .bigclients__text{ display:flex; flex-direction:column; align-items:center; gap:6px; min-width:0; }
        .bigclients__thumb{ display:none; }
        @media (hover:hover){ .bigclients__row:hover{ padding-top:28px; padding-bottom:28px; } }
        .bigclients__name{
          font-family:'Inter',sans-serif; font-weight:800; line-height:1;
          font-size:clamp(32px,6vw,64px); color:#4a4842; transition:color 280ms ease;
        }
        @media (hover:hover){ .bigclients__row:hover .bigclients__name{ color:#f4f3f0; } }
        .bigclients__note{
          font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:#5f5c56;
        }

        .bigclients__preview{
          position:fixed; top:0; left:0; width:30vw; aspect-ratio:3/4; max-height:78vh; max-width:520px;
          border-radius:16px; background-size:cover; background-position:center; background-color:#1c1c1a;
          pointer-events:none; z-index:200; opacity:0;
          transform:translate3d(-9999px,-9999px,0) translate(-50%,-50%) scale(0.9);
          transition:opacity 260ms ease, scale 260ms ease;
          box-shadow:0 30px 80px rgba(0,0,0,0.5);
          display:flex; align-items:center; justify-content:center;
        }
        .bigclients__preview.is-visible{ opacity:1; }
        @media (max-width:900px){
          .bigclients__preview{ display:none; }
          .bigclients__name{ font-size:clamp(24px,6.4vw,40px); line-height:1.05; color:#e9e7e1; }
          /* touch layout: a small cover on the left, the name beside it */
          .bigclients__row{
            flex-direction:row; align-items:center; justify-content:flex-start; gap:16px;
            padding:14px 0; text-align:left; border-top:1px solid rgba(255,255,255,0.09);
          }
          .bigclients__list .bigclients__row:last-child{ border-bottom:1px solid rgba(255,255,255,0.09); }
          .bigclients__text{ align-items:flex-start; gap:6px; }
          .bigclients__thumb{
            display:block; flex:none; width:56px; height:72px; border-radius:10px;
            background-color:#1c1c1a; background-size:cover; background-position:center;
          }
        }


        /* ---------- work archive ---------- */
        .archive__tabs{ display:flex; gap:10px; flex-wrap:wrap; margin:40px 0 44px; }
        .archive__tab{
          font-size:13px; font-weight:600; padding:10px 18px; border-radius:999px;
          border:1px solid var(--line); color:var(--muted); transition:all 200ms ease;
        }
        .archive__tab:hover{ border-color:var(--accent); color:var(--accent); }
        .archive__tab.is-active{ background:var(--ink); border-color:var(--ink); color:var(--paper); }
        .archive__grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:20px; }
        .archive-card{
          display:block; background:var(--card); border-radius:16px; overflow:hidden;
          position:relative; transition:transform 300ms cubic-bezier(.16,.8,.24,1);
        }
        .archive-card:hover{ transform:translateY(-4px); }
        .archive-card__image{
          height:180px; background-size:cover; background-position:center;
        }
        .archive-card__body{ padding:20px 22px 24px; }
        .archive-card__cat{ font-size:11px; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--accent); }
        .archive-card__body h4{ font-family:'Inter',sans-serif; font-weight:800; font-size:17px; margin:10px 0 8px; color:var(--ink); }
        .archive-card__body p{ font-size:13px; color:var(--muted); margin:0; line-height:1.5; }
        .archive-card__highlight{
          display:inline-block; margin-top:12px; font-size:11px; font-weight:700;
          color:var(--accent); border:1px solid rgba(255,68,0,0.3); border-radius:999px; padding:5px 10px;
        }
        .archive-card__arrow{
          position:absolute; top:16px; right:16px; color:#fff; background:rgba(11,11,10,0.55);
          border-radius:50%; padding:6px; width:28px; height:28px; opacity:0; transition:opacity 200ms ease;
        }
        .archive-card:hover .archive-card__arrow{ opacity:1; }
        @media (max-width:900px){ .archive__grid{ grid-template-columns:repeat(2,1fr); } }
        @media (max-width:600px){ .archive__grid{ grid-template-columns:1fr; } }

        /* ---------- about ---------- */
        .timeline__row{ display:grid; grid-template-columns:160px 1fr 200px; gap:16px; padding:20px 0; border-top:1px solid var(--line); align-items:baseline; }
        .timeline .reveal:last-child{ border-bottom:1px solid var(--line); }
        .timeline__year{ font-family:'Inter',sans-serif; font-weight:700; font-size:13px; color:var(--muted); }
        .timeline__role{ font-size:17px; font-weight:500; }
        .timeline__place{ color:var(--muted); font-size:14px; text-align:right; }
        @media (max-width:700px){ .timeline__row{ grid-template-columns:1fr; gap:6px; } .timeline__place{ text-align:left; } }

        .about-bio-grid{ display:grid; grid-template-columns:1.2fr 0.8fr; gap:64px; align-items:start; }
        .about-bio{ max-width:640px; }
        .about-bio h2{ margin:14px 0 24px; font-size:clamp(26px,3.4vw,38px); }
        .about-bio p{ color:var(--muted); font-size:17px; line-height:1.65; margin:0 0 18px; }
        .about-bio p:last-child{ margin-bottom:0; }
        .about-portrait{
          width:100%; aspect-ratio:7/8.5; border-radius:18px; background-size:cover;
          background-position:center; position:sticky; top:110px;
        }
        @media (max-width:860px){
          .about-bio-grid{ grid-template-columns:1fr; gap:32px; }
          .about-portrait{ position:relative; top:auto; max-width:420px; }
        }

        .shelf{ display:grid; grid-template-columns:repeat(5,1fr); gap:20px; margin-top:44px; }
        .shelf__item{ display:flex; flex-direction:column; gap:12px; }
        .shelf__item-image{
          width:100%; aspect-ratio:1/1; border-radius:14px; background-size:cover;
          background-position:center; transition:transform 300ms cubic-bezier(.16,.8,.24,1);
        }
        .shelf__item:hover .shelf__item-image{ transform:translateY(-4px); }
        .shelf__item-caption{ font-size:13px; color:var(--muted); text-align:center; }
        @media (max-width:760px){ .shelf{ grid-template-columns:repeat(2,1fr); } }

        /* garage CTA (About) */
        .garage__grid{ display:grid; grid-template-columns:minmax(0,1.1fr) minmax(0,0.9fr); gap:clamp(36px,6vw,96px); align-items:center; }
        .garage__copy{ max-width:760px; }
        .garage__headline{ font-size:clamp(28px,3.3vw,48px); margin:14px 0 26px; line-height:1.08; text-wrap:balance; }
        .garage__headline > span{ display:block; color:var(--muted); }
        .garage__headline .accent-word{ color:var(--accent); }
        .garage__lede{ color:var(--muted); font-size:17px; line-height:1.65; max-width:560px; margin:0 0 34px; }
        .garage__label{ margin:0 0 12px; font-size:12px; font-weight:600; letter-spacing:0.13em; text-transform:uppercase; color:var(--muted); }
        .garage__things{ display:flex; flex-wrap:wrap; gap:10px; margin:0 0 38px; padding:0; list-style:none; }
        .garage__thing{ padding:9px 16px; border:1px solid var(--line); border-radius:999px; font-size:14px; font-weight:500; color:var(--ink); }
        .garage__thing.is-lit{ border-color:rgba(255,68,0,0.55); background:var(--accent-soft); }
        .garage__actions{ display:flex; flex-wrap:wrap; align-items:center; gap:14px; }
        .garage__side{ width:100%; max-width:800px; justify-self:end; }
        .garage__photo{ position:relative; margin:0; }
        .garage__frame{ position:relative; overflow:hidden; border-radius:20px; aspect-ratio:4/3; background:#17171a; }
        .garage__img{
          position:absolute; inset:0; width:100%; height:100%; display:block;
          object-fit:cover; object-position:50% 55%; transform:scale(1.06); transform-origin:50% 50%;
          will-change:transform; user-select:none; -webkit-user-drag:none;
        }
        /* the sticker: sits on the photo's top-right corner, band-coloured so it reads as a notch */
        .garage-badge{
          position:absolute; top:0; right:0; z-index:2; transform:translate(18%,-28%);
          display:grid; place-items:center; border-radius:50%; background:var(--paper);
          width:clamp(124px,11.5vw,164px); aspect-ratio:1/1;
        }
        .garage-badge__spin{ position:absolute; inset:0; will-change:transform; }
        .garage-badge__ring{ width:100%; height:100%; overflow:visible; animation:garageSpin 24s linear infinite; }
        .garage-badge__ring text{ fill:var(--ink); font-family:'Inter',sans-serif; font-weight:600; font-size:16px; }
        .garage-badge__disc{
          width:46%; aspect-ratio:1/1; border-radius:50%; display:grid; place-items:center;
          background:#f4f3f0; color:#111110;
          transition:transform 500ms cubic-bezier(.16,.8,.24,1), background 250ms ease, color 250ms ease;
        }
        .garage-badge:hover .garage-badge__disc{ transform:scale(1.1); background:var(--accent); color:#fff; }
        @keyframes garageSpin{ to{ transform:rotate(360deg); } }
        @media (max-width:980px){
          .garage__grid{ grid-template-columns:1fr; gap:64px; }
          .garage__side{ max-width:none; justify-self:stretch; }
          .garage-badge{ transform:translate(8%,-34%); }
        }
        @media (prefers-reduced-motion: reduce){
          .garage-badge__ring{ animation:none; }
          .garage__img{ transform:none; }
        }

        .skills-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:var(--line); border:1px solid var(--line); margin-top:44px; }
        .skills-grid__item{ background:var(--white); padding:28px 24px; font-size:15px; font-weight:500; }
        @media (max-width:700px){ .skills-grid{ grid-template-columns:repeat(2,1fr); } }

        /* ---------- contact ---------- */
        .contact-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:var(--line); padding:0; border-top:1px solid var(--line); }
        .contact-card{ background:var(--white); padding:48px 36px; }
        .contact-card p{ color:var(--muted); margin-top:6px; }
        .contact-card p a{ color:var(--muted); text-decoration:underline; text-decoration-color:var(--line); }
        .contact-card p a:hover{ color:var(--accent); }
        @media (max-width:800px){ .contact-grid{ grid-template-columns:1fr; } }
      `}</style>

      <CustomCursor />
      <NavBar setPage={setPage} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MenuOverlay open={menuOpen} page={page} setPage={setPage} setMenuOpen={setMenuOpen} />

      <main>
        {page === "home" && <Home setPage={setPage} />}
        {page === "work" && <Work />}
        {page === "about" && <About setPage={setPage} />}
        {page === "contact" && <Contact />}
      </main>

      <FooterStage setPage={setPage} withCta={page !== "contact"} />
    </div>
  );
}

/* @@DIECAST-PHOTO:BEGIN */
/* ------------------------------------------------------------------ */
/*  DIECAST PHOTO (About > Off The Clock): 1400 x 1050 JPEG, embedded    */
/*  so this single file works anywhere. One long line, on purpose: do    */
/*  not edit it. To swap the photo, replace the string, or point the     */
/*  <img> in GarageCta at a file in /public.                             */
/*  Source: Unsplash, martin-hertz-sESaKl83W8k-unsplash.jpg (free to use) */
/* ------------------------------------------------------------------ */
const DIECAST_PHOTO_DATA = "data:image/jpeg;base64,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";
/* @@DIECAST-PHOTO:END */
