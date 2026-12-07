export interface ServiceDetail {
  id: string;
  title: "Branding & Identity" | "Web Design" | "Digital Experiences";
  tagline: string;
  intro: string;
  variant: "a" | "d" | "c";
  slot: number;
  included: string[];
  deliverables: string[];
}

export const SERVICES_DETAIL: ServiceDetail[] = [
  {
    id: "branding-and-identity",
    title: "Branding & Identity",
    tagline: "Names, logos and systems that feel distinct and hold up everywhere.",
    intro:
      "We collaborate closely with founders and executive teams to shape enduring visual identities. Our strategic framework strips away decorative noise to reveal an authentic, unmistakable visual voice that commands respect across every brand touchpoint.",
    variant: "a",
    slot: 3,
    included: [
      "Brand Positioning & Core Narrative — Uncovering what makes your brand genuinely singular and articulating clear narrative pillars.",
      "Visual Identity System — Crafting mark suites, bespoke typography choices, and organic, cohesive color palettes.",
      "Design Systems & Token Guidelines — Executable, comprehensive documentation enabling effortless scaling across teams.",
      "Print, Collateral & Packaging — Tangible brand expressions, editorial stationery, and tactile physical applications.",
      "Digital Brand Governance — Scalable vector asset packages, responsive brand tokens, and motion guidelines.",
    ],
    deliverables: [
      "Complete Brand Identity Guidelines (PDF & Digital)",
      "Production-ready Vector Asset Library",
      "Typographic Hierarchy & Token System",
      "Physical Packaging & Collateral Templates",
    ],
  },
  {
    id: "web-design",
    title: "Web Design",
    tagline: "Considered, responsive websites designed around how people read.",
    intro:
      "Our web design practice combines aesthetic restraint with structural precision. We build digital flagships optimized for human readability, deliberate pacing, and effortless conversion—turning complex business offerings into clear, captivating online experiences.",
    variant: "d",
    slot: 4,
    included: [
      "Information Architecture & Pacing — Structuring intuitive user journeys and editorial hierarchies tailored to your audience.",
      "Custom Wireframing & Prototyping — Developing responsive wireframes to validate layout rhythm and content cadence.",
      "High-Fidelity Interface Design — Elegant, typography-led visual layouts crafted with generous negative space.",
      "Interactive Micro-Interactions — Subtle motion cues and transitions that guide the eye without creating cognitive fatigue.",
      "Technical Design Handoff — Strict component specs, spacing systems, and accessibility compliance benchmarks.",
    ],
    deliverables: [
      "Responsive Figma Component System",
      "Interactive Prototype & Transition Specs",
      "Design Token Documentation",
      "WCAG 2.1 AA Accessibility Guidelines",
    ],
  },
  {
    id: "digital-experiences",
    title: "Digital Experiences",
    tagline: "Interactive stories, campaigns and products built with care.",
    intro:
      "We build immersive digital moments that engage the senses and elevate brand perception. From bespoke launch microsites to interactive product platforms, we craft experiences that evoke emotional resonance while maintaining uncompromising technical performance.",
    variant: "c",
    slot: 5,
    included: [
      "Creative Concepting & Narrative Direction — Conceptualizing immersive digital stories that convey bold brand milestones.",
      "Kinetic Motion Choreography — Calibrated animations and scroll-driven narratives running at silky 60fps.",
      "Interactive Product Demos & Microsites — High-impact campaign platforms engineered for high engagement and recall.",
      "3D Spatial & Asset Integration — Thoughtful incorporation of tactile 3D elements, textures, and custom lighting.",
      "Cross-Platform Performance Auditing — Rigorous optimization ensuring rapid load times and fluid behavior across devices.",
    ],
    deliverables: [
      "Motion Direction & Keyframe Choreography",
      "Interactive Product Experience Specs",
      "Asset Optimization & Compression Manifest",
      "Cross-Device Quality Assurance Audit",
    ],
  },
];
