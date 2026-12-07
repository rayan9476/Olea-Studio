// Curated high-resolution Unsplash images for agency landing page (Olea Studio)
export const IMAGES: string[] = [
  "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=2800&q=85", // 0 Hero pill 1: ceramic vessel & organic shadow
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=2800&q=85", // 1 Hero pill 2 (tall): sculptural abstract 3D forms
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2800&q=85", // 2 Hero pill 3: minimal architectural interior
  "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=2800&q=85", // 3 Service 1: Branding & Identity stationery mockup
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=2800&q=85", // 4 Service 2: Web Design & responsive layout
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=2800&q=85", // 5 Service 3: Digital Experiences interactive tech
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2800&q=85", // 6 Studio: sunlit Scandinavian design studio
  "https://images.unsplash.com/photo-1576153192396-180ecef2a715?auto=format&fit=crop&w=2800&q=85", // 7 Studio detail: hands curating tactile swatches
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=2800&q=85", // 8 Process: creative strategy & wireframe workshop
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2800&q=85", // 9 Project 1: Fernhall Hotels (branding & interior)
  "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=2800&q=85", // 10 Project 2: Marlow Ceramics (handcrafted pottery)
  "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=2800&q=85", // 11 Project 3: Northpine App (clean mobile UX)
  "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=2800&q=85", // 12 Journal 1: What makes brand identity last
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2800&q=85", // 13 Journal 2: Designing calmer websites
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2800&q=85", // 14 Journal 3: Inside our discovery workshop
];

export const NAV = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["Approach", "#process"],
  ["Studio", "#studio"],
  ["Journal", "#journal"],
  ["Contact", "#contact"],
] as const;

export const CLIENTS = ["Marlow", "Fernhall", "Aurelia", "Kinfolk&Co", "Northpine"];

export const SERVICES = [
  { t: "Branding & Identity", d: "Names, marks, and visual systems built to stay distinct across print and screen.", v: "a", slot: 3 },
  { t: "Web Design", d: "Editorial, responsive websites paced around how people actually read and decide.", v: "d", slot: 4 },
  { t: "Digital Experiences", d: "Interactive launches, stories, and products engineered with quiet precision.", v: "c", slot: 5 },
];

export const STEPS = [
  { n: "01.", t: "Listen", d: "We map your market, audience habits, and constraints in focused working sessions." },
  { n: "02.", t: "Shape", d: "Typography, layout, and identity systems are tested in context until every choice earns its place." },
  { n: "03.", t: "Launch", d: "Production builds, documentation, and clean handoff equip your team to grow without friction." },
];

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectSection {
  heading: string;
  body: string;
}

export interface ProjectDetail {
  id: string;
  t: string;
  title: string;
  d: string;
  c: string;
  y: string;
  label: string;
  v: "a" | "b" | "c" | "d";
  variant: "a" | "b" | "c" | "d";
  slot: number;
  intro: string;
  facts: ProjectFact[];
  sections: ProjectSection[];
}

export const PROJECTS: ProjectDetail[] = [
  {
    id: "fernhall-hotels",
    t: "Fernhall Hotels",
    title: "Fernhall Hotels",
    d: "Identity system, wayfinding, and booking experience for a collection of coastal retreats.",
    c: "Branding",
    y: "2026",
    label: "BRANDING · 2026",
    v: "d",
    variant: "d",
    slot: 9,
    intro:
      "Fernhall operates four cliffside and cove properties along the Atlantic coast. They asked us to unify the group under a single, unhurried visual language that feels as grounded in the building as it does on a phone screen.",
    facts: [
      { label: "Client", value: "Fernhall Hospitality Group" },
      { label: "Year", value: "2026" },
      { label: "Services", value: "Brand Identity, Wayfinding, Web Design" },
      { label: "Scope", value: "4 properties · 14-week engagement" },
    ],
    sections: [
      {
        heading: "Context & Direction",
        body: "Each house had grown its own stationery, signage, and booking flow over a decade. Rather than erasing those local quirks, we built a shared typographic spine and a salt-washed palette that lets every property keep its own light and landscape.",
      },
      {
        heading: "Identity & Tactile Detail",
        body: "We paired a narrow editorial serif with a quiet grotesque for room numbers, key tags, linen labels, and brass exterior plaques. Paper stocks were chosen to age gracefully in damp coastal air.",
      },
      {
        heading: "A Calmer Booking Flow",
        body: "Online reservations were rebuilt around how guests actually plan a stay—leading with season, room orientation, and walking distance to the water before asking for dates and rates.",
      },
      {
        heading: "Outcome",
        body: "Direct bookings rose steadily across the shoulder seasons, and the in-house team now launches seasonal dining and residency pages from a single documented component system.",
      },
    ],
  },
  {
    id: "marlow-ceramics",
    t: "Marlow Ceramics",
    title: "Marlow Ceramics",
    d: "Editorial storefront and studio archive celebrating wheel-thrown stoneware.",
    c: "Web design",
    y: "2025",
    label: "WEB DESIGN · 2025",
    v: "c",
    variant: "c",
    slot: 10,
    intro:
      "Marlow produces small-batch tableware and architectural vessels from a converted mill studio. They needed an online home that treats each kiln firing like an exhibition rather than an endless catalog.",
    facts: [
      { label: "Client", value: "Marlow Studio" },
      { label: "Year", value: "2025" },
      { label: "Services", value: "Web Design, Art Direction, E-commerce" },
      { label: "Scope", value: "Storefront & Archive · 10-week engagement" },
    ],
    sections: [
      {
        heading: "Pacing the Storefront",
        body: "Standard e-commerce grids flatten handmade work. We designed an editorial rhythm with generous margins, natural-light photography, and room to note clay body, glaze chemistry, and firing temperature.",
      },
      {
        heading: "Kiln Release Cadence",
        body: "Because pieces sell through quickly after each firing, out-of-stock work transitions cleanly into a permanent studio archive—keeping past commissions visible for interior architects and collectors.",
      },
      {
        heading: "Crafted for Quiet Browsing",
        body: "Subtle image transitions, clear dimension drawings, and a single-page checkout keep the focus on form and texture without pop-ups or urgency banners.",
      },
    ],
  },
  {
    id: "northpine-app",
    t: "Northpine App",
    title: "Northpine App",
    d: "Calm mobile companion for mindful daily planning and offline reading.",
    c: "Digital experience",
    y: "2025",
    label: "DIGITAL EXPERIENCE · 2025",
    v: "a",
    variant: "a",
    slot: 11,
    intro:
      "Northpine is an independent productivity tool built for people tired of streaks, badges, and notification noise. We partnered with their founding engineers to shape the product interface and launch story from the ground up.",
    facts: [
      { label: "Client", value: "Northpine Software" },
      { label: "Year", value: "2025" },
      { label: "Services", value: "Product Design, Design System, Motion" },
      { label: "Scope", value: "iOS & Web Companion · 12-week engagement" },
    ],
    sections: [
      {
        heading: "Designing Without Urgency",
        body: "Every screen was stripped back to three deliberate states: morning intention, focused reading, and evening wrap-up. Warm paper tones and low-contrast dividers replace harsh alert colors.",
      },
      {
        heading: "Typography as Interface",
        body: "With few icons and zero dashboards, typographic hierarchy carries the entire navigation. Long-form saved articles reflow into a clean reading view that works reliably offline.",
      },
      {
        heading: "Motion & Handoff",
        body: "We defined a compact set of tactile gestures and spring curves, delivered alongside tokenized SwiftUI and web specs so engineering could ship without guesswork.",
      },
    ],
  },
];

export const FEATURES = [
  { n: "01", t: "Intentional Restraint", d: "Every type choice, margin, and interaction serves a clear purpose.", p: "M12 3c3 3 3 15 0 18M3 12h18", circle: true },
  { n: "02", t: "Commercial Clarity", d: "Visual craft anchored in positioning, conversion, and long-term value.", p: "M4 20V10M10 20V4M16 20v-8M22 20H2", circle: false },
  { n: "03", t: "Direct Collaboration", d: "Weekly working reviews with the people actually designing and building.", p: "M9 5a4 4 0 100 8 4 4 0 000-8zM16 11a4 4 0 100 8 4 4 0 000-8z", circle: false },
];

export const ARTICLES = [
  { c: "Branding", date: "12 Oct 2026", t: "What makes a brand identity last", v: "a", slot: 12 },
  { c: "Web", date: "28 Sep 2026", t: "Designing calmer websites", v: "d", slot: 13 },
  { c: "Process", date: "9 Sep 2026", t: "Inside our discovery workshop", v: "c", slot: 14 },
];
