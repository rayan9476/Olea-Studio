export interface Article {
  id: string;
  category: string;
  date: string;
  title: string;
  variant: "a" | "d" | "c";
  slot: number;
  readTime: string;
  paragraphs: string[];
}

export const ARTICLES_DATA: Article[] = [
  {
    id: "what-makes-a-brand-identity-last",
    category: "Branding",
    date: "12 Oct 2026",
    title: "What makes a brand identity last",
    variant: "a",
    slot: 12,
    readTime: "4 min read",
    paragraphs: [
      "In an era obsessed with velocity and fleeting aesthetics, enduring visual identities are remarkably rare. Most modern branding initiatives confuse novelty with distinction, producing identities that feel sharp for a single season before looking hopelessly dated.",
      "Longevity begins with restraint. When we strip away superfluous ornamentation and decorative trends, what remains is the pure character of the brand. Typography that respects proportion, a color palette anchored in organic resonance, and marks that communicate an essential idea without shouting.",
      "A resilient identity is not rigid; it is elastic. It behaves more like a visual vernacular than a set of restrictive rules. Across packaging, physical environments, editorial publications, and high-frequency digital touchpoints, the system adapts effortlessly without losing its unmistakable center of gravity.",
      "We believe the brands that endure are those built on quiet conviction. They do not clamor for attention through chromatic noise; instead, they command respect through cohesion, tactile precision, and an unwavering commitment to craft.",
      "When evaluating any design decision, we ask one fundamental question: will this still feel intentional, honest, and quietly distinctive ten years from today?",
    ],
  },
  {
    id: "designing-calmer-websites",
    category: "Web",
    date: "28 Sep 2026",
    title: "Designing calmer websites",
    variant: "d",
    slot: 13,
    readTime: "5 min read",
    paragraphs: [
      "The modern internet suffers from sensory exhaustion. Popups compete with floating banners, aggressive micro-interactions fight for cursor focus, and kinetic motion often masks a glaring absence of substance. We have traded clarity for agitation.",
      "Designing a calmer website requires intentional deceleration. It starts by treating white space not as an emptiness to be populated, but as breathing room that grants dignity to the words and imagery that matter most.",
      "Typography plays an indispensable role in establishing digital serenity. Generous line heights, thoughtful typographic scale, and natural contrast ratios allow readers to absorb long-form prose and visual narratives without friction or eye strain.",
      "Motion should serve comprehension rather than showmanship. Subtle transitions and smooth inertial pacing guide the eye intuitively, preserving spatial orientation while creating a serene cadence as people move through an experience.",
      "Calm digital experiences ultimately signal confidence. When a brand resists frantic engagement mechanics, it honors the visitor's time and attention—fostering trust that outlives any metric-driven gimmick.",
    ],
  },
  {
    id: "inside-our-discovery-workshop",
    category: "Process",
    date: "9 Sep 2026",
    title: "Inside our discovery workshop",
    variant: "c",
    slot: 14,
    readTime: "4 min read",
    paragraphs: [
      "Before we sketch a single mark or open Figma, we listen. Our discovery workshop is a rigorous, unhurried collaborative session where founders, creative leads, and strategists interrogate the foundational assumptions of the brand.",
      "We believe great design cannot be imposed from the outside; it must be excavated from within. By exploring customer friction, competitive landscapes, and core cultural principles, we uncover the tension that will define the visual and strategic direction.",
      "The workshop is structured around disciplined inquiry rather than superficial brainstorming. We map out emotional resonance, test semantic vocabularies, and define both what the brand unequivocally is and what it will never be.",
      "This process eliminates subjective ambiguity early. When creative work commences, every stakeholder shares an agreed-upon vocabulary, ensuring decisions are grounded in deliberate purpose rather than personal whim.",
      "By the conclusion of the workshop, clarity replaces guesswork. We emerge with a strategic foundation that informs every subsequent phase—from identity design and tone of voice to web architecture and launch execution.",
    ],
  },
  {
    id: "the-art-of-editorial-typography",
    category: "Typography",
    date: "24 Aug 2026",
    title: "The art of editorial typography",
    variant: "a",
    slot: 12,
    readTime: "3 min read",
    paragraphs: [
      "Typography is the architecture of the written word. In digital products, the discipline of editorial typesetting transforms simple interfaces into expressive narratives that hold the reader's attention with natural ease.",
      "Every typeface carries an emotional temperature. Selecting a serif with historical warmth or a grotesque sans with structural austerity establishes the mood before a single sentence is consciously parsed.",
      "The subtleties of hierarchy, tracking, and leading require rigorous calibration across viewports. When typography is treated with editorial deference, content gains an authoritative cadence that commands respect.",
    ],
  },
  {
    id: "crafting-meaningful-micro-interactions",
    category: "Interaction",
    date: "15 Aug 2026",
    title: "Crafting meaningful micro-interactions",
    variant: "d",
    slot: 13,
    readTime: "4 min read",
    paragraphs: [
      "Micro-interactions should never exist merely to show off technical competence. The best motion design operates just below the threshold of conscious awareness, providing quiet confirmation rather than spectacle.",
      "A delicate hover response, a seamless transition between views, or a tactile button feedback loop grounds the user within the digital space. It answers questions before they are asked.",
      "When we eliminate jarring jumps and abrupt layout shifts, navigation becomes an intuitive extension of thought. Restraint in choreography is what separates polished craftsmanship from superficial distraction.",
    ],
  },
  {
    id: "sustainable-digital-design",
    category: "Strategy",
    date: "2 Aug 2026",
    title: "Principles of sustainable digital design",
    variant: "c",
    slot: 14,
    readTime: "5 min read",
    paragraphs: [
      "Digital experiences have a tangible footprint. From energy consumption in data centers to the cognitive burden placed on users, thoughtful digital architecture must prioritize efficiency and longevity.",
      "Optimized asset pipelines, lean codebases, and purposeful asset caching deliver lightning-fast response times while radically minimizing computing overhead.",
      "Sustainable design also honors human attention. By refusing dark patterns and bloated tracking scripts, we build sustainable relationships grounded in transparency and mutual respect.",
    ],
  },
  {
    id: "the-power-of-negative-space",
    category: "Design",
    date: "19 Jul 2026",
    title: "The power of negative space in digital spaces",
    variant: "a",
    slot: 9,
    readTime: "4 min read",
    paragraphs: [
      "Emptiness is not the absence of design; it is design's most potent instrument. Negative space frames content, establishes visual equilibrium, and gives the observer room to contemplate what matters.",
      "In commercial interfaces, there is an incessant temptation to fill every corner with banners, tooltips, and badges. Resisting this urge requires confidence and editorial clarity.",
      "When space is used purposefully, focal elements emerge effortlessly. The brand feels calm, deliberate, and undeniably confident.",
    ],
  },
  {
    id: "building-design-systems-that-scale",
    category: "Systems",
    date: "5 Jul 2026",
    title: "Building design systems that actually scale",
    variant: "d",
    slot: 10,
    readTime: "6 min read",
    paragraphs: [
      "Many design systems collapse under their own complexity within their first year. When documentation becomes more cumbersome than building, adoption rapidly plummets across product teams.",
      "The most effective systems start lean. Rather than cataloging every conceivable variation, they define a cohesive set of primitives—tokens, spatial rhythms, and typographic scales—that empower intuitive composition.",
      "A scalable system embraces living evolution. As products expand, components are refined through real-world stress tests rather than theoretical dogmatism.",
    ],
  },
  {
    id: "the-future-of-quiet-interfaces",
    category: "UX",
    date: "21 Jun 2026",
    title: "The future belongs to quiet interfaces",
    variant: "c",
    slot: 11,
    readTime: "4 min read",
    paragraphs: [
      "As software permeates every waking minute, interfaces that shout will inevitably be muted. The future of exceptional product design belongs to software that knows when to recede into the background.",
      "Quiet interfaces do not demand constant engagement. They facilitate tasks with swift clarity, present pertinent information contextually, and quietly step aside.",
      "By designing with quiet intent, we build tools that elevate focus and restore agency to the people who use them every day.",
    ],
  },
];
