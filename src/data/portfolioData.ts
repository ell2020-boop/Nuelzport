import darianPoolsideImg from '../assets/images/darian_poolside_real.webp';
import killingsworthHeroImg from '../assets/images/killingsworth_hero_real.webp';
import samanateHeroImg from '../assets/images/samanate_hero.webp';
import teoarisHeroImg from '../assets/images/teoaris_consult_hero.webp';
import drSpaImg from '../assets/images/dr_spa_hero.webp';
import orchidDentalImg from '../assets/images/orchid_dental_hero.webp';
import onePageConsultantImg from '../assets/images/work_one_page_consultant.webp';

export type PageId = 'home' | 'about';

export type SectionId = 'home' | 'works' | 'services' | 'about' | 'guarantees' | 'faq' | 'contact';

export type ProjectCategory =
  | 'All Work'
  | 'Business'
  | 'Health & Wellness'
  | 'One-Page Sites';

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  role: string;
  isConcept: boolean;
  isComingSoon?: boolean;
  liveUrl?: string;
  projectFocus: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  aspectClass: string;
  featured?: boolean;
}

export interface ServiceOffering {
  index: string;
  title: string;
  description: string;
}

export interface GuaranteeCard {
  step: string;
  title: string;
  detail: string;
  highlight: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
}

export const DESIGNER_PROFILE = {
  name: 'Flameweave Digital',
  agencyName: 'Flameweave Digital',
  founderName: 'Fortune Allwell',
  founderRole: 'Founder, Flameweave Digital',
  title: 'Flameweave Digital · Weave the web. Ignite the brand',
  whatsappUrl: 'https://wa.me/+2348144771422',
  whatsappDisplay: '+234 814 477 1422',
  location: 'Remote Worldwide',
  availability: 'Accepting client projects',
};

export const PROOF_METRICS = [
  {
    value: '2+',
    label: 'Years Designing',
    context: 'Building business, one-page, health & wellness websites.',
  },
  {
    value: '10+',
    label: 'Sites Built',
    context: 'Custom client builds & focused one-page sites',
  },
  { value: '1h', label: 'Response Window', context: 'Direct Quote Form Replies' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'darian-home-services',
    title: 'Darian Home Services — CSRA Landscaping',
    client: 'Darian Home Services',
    category: 'Business',
    year: '2026',
    role: 'Web Design & Full-Stack Build',
    isConcept: false,
    liveUrl: 'https://darianlandscaping.vercel.app',
    projectFocus:
      'Interactive before-and-after yard slider, CSRA field photo & video gallery, and direct SMS quick-quote builder.',
    summary:
      "A mobile-first lead-generation site for Darian Brown's CSRA landscaping business, highlighting tree pruning, hedge trimming, planting, and yard cleanups with instant inquiry options.",
    challenge:
      'Local homeowners want clear proof of real yard transformations and a fast way to request an estimate from their phone without digging through cluttered service pages.',
    approach:
      'Designed around warm cream and deep forest-green branding with interactive drag sliders comparing overgrown vs. cleaned-up yards, field videos, a customer story, and a pre-filled SMS quote builder.',
    deliverables: [
      'Mobile-First Lead Site',
      'Before & After Drag Slider',
      'Field Photo & Video Gallery',
      'SMS Quick Quote Builder',
    ],
    image: darianPoolsideImg,
    imageAlt:
      'Real landscaping photo from Darian Home Services showing poolside hedge trimming beside a stone waterfall',
    imageWidth: 881,
    imageHeight: 666,
    aspectClass: 'aspect-[16/9]',
    featured: true,
  },
  {
    id: 'killingsworth-homes',
    title: 'Killingsworth Homes — Architectural Property Showcase',
    client: 'Killingsworth Homes',
    category: 'Business',
    year: '2026',
    role: 'Web Design & Frontend Build',
    isConcept: false,
    liveUrl: 'https://killingsworthhomes.vercel.app',
    projectFocus:
      'Curated architectural residence showcase, principal-led overview, and direct tour & 15-minute call booking.',
    summary:
      'An editorial architectural homes and waterfront showcase website for Shaunda Killingsworth serving buyers and sellers across Sarasota, Winter Park, Longboat Key, and Naples, Florida.',
    challenge:
      'Independent luxury home businesses need an intentional, calm digital presence that highlights architectural curation and personal representation rather than a crowded brokerage template.',
    approach:
      'Crafted a minimalist light-stone gallery aesthetic pairing clean geometric typography with selected Florida residences, a transparent client workflow, and direct tour and call scheduling.',
    deliverables: [
      'Editorial Architecture UI',
      'Curated Residence Showcase',
      'Principal-Led Client Flow',
      'Direct Tour & Call Booking',
    ],
    image: killingsworthHeroImg,
    imageAlt:
      'Real architectural Florida coastal residence photo from Killingsworth Homes showing board-formed concrete, travertine terrace, and infinity pool',
    imageWidth: 1100,
    imageHeight: 614,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'samanate-construction',
    title: 'Samanate Construction Limited — Master Building & Civil Engineering',
    client: 'Samanate Construction Limited',
    category: 'Business',
    year: '2026',
    role: 'Web Design & Frontend Build',
    isConcept: false,
    liveUrl: 'https://samanateconstruction.vercel.app',
    projectFocus:
      'Architectural portfolio showcase spanning residential villas, commercial pavilions, and institutional builds in Lagos with direct project consultation.',
    summary:
      'An editorial master building and civil engineering website for Samanate Construction Limited in Lagos, highlighting structural steel, coastal foundations, and turnkey construction for architects and developers.',
    challenge:
      'High-end construction and civil engineering firms need a disciplined digital presence that proves structural capability, site precision, and material craft without cluttered contractor templates.',
    approach:
      'Built an architectural warm-stone and charcoal showcase pairing full-bleed Lagos build photography with structural capabilities, deep foundation detailing, and a direct project consultation inquiry flow.',
    deliverables: [
      'Architectural Construction UI',
      'Signature Build Case Grid',
      'Structural Capability Breakdown',
      'Project Consultation Flow',
    ],
    image: samanateHeroImg,
    imageAlt:
      'Architectural monolith concrete construction showcase from Samanate Construction Limited in Lagos, Nigeria',
    imageWidth: 800,
    imageHeight: 600,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'teoaris-consulting',
    title: 'Teoaris Consulting — Business Management Consultancy in Lagos',
    client: 'Teoaris Consulting',
    category: 'Business',
    year: '2026',
    role: 'Web Design & Frontend Build',
    isConcept: false,
    liveUrl: 'https://teoarisconsult.vercel.app',
    projectFocus:
      'Executive advisory positioning across Strategy & Market Entry, Business Transformation, and Organisation & People with direct consultation booking.',
    summary:
      'An authoritative editorial website for Teoaris Consulting in Lagos, partnering with enterprises, startups, and institutions across Nigeria and Africa on strategy execution, transformation, and leadership performance.',
    challenge:
      'Management consultancies need a calm, high-credibility digital presence that communicates analytical rigor, real operating-model experience, and executive authority without generic corporate clichés.',
    approach:
      'Designed an editorial ivory, obsidian, and brushed-gold web experience showcasing structured three-pillar practice areas, case diagnostics from Lagos engagements, and a direct executive consultation workflow.',
    deliverables: [
      'Executive Consultancy UI',
      'Three-Pillar Practice Architecture',
      'Advisory Case Highlights',
      'Direct Consultation Inquiry Flow',
    ],
    image: teoarisHeroImg,
    imageAlt:
      'Executive management consultancy boardroom overlooking the Lagos skyline at golden hour for Teoaris Consulting',
    imageWidth: 1200,
    imageHeight: 900,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'dr-spa-wellness',
    title: 'Dr Spa Beauty and Wellness — Luxury Spa in Abeokuta',
    client: 'Dr Spa Beauty and Wellness',
    category: 'Health & Wellness',
    year: '2026',
    role: 'Web Design & Frontend Build',
    isConcept: false,
    liveUrl: 'https://drspa.vercel.app',
    projectFocus:
      'Immersive sanctuary gallery, signature massage & facial ritual booking, and direct WhatsApp & location access in Ibara, Abeokuta.',
    summary:
      'A serene, luxury wellness website for Dr Spa Beauty and Wellness located at 32 First Avenue, Ibara, Abeokuta, offering therapeutic massages, facials, and relaxation treatments.',
    challenge:
      'Luxury wellness sanctuaries need a calm, unhurried digital atmosphere that communicates peace, hygiene, and ritual quality while making session booking effortless on mobile phones.',
    approach:
      'Crafted an editorial sanctuary layout featuring ambient stone and warm daylight photography, structured treatment menus, client testimonials, and a direct appointment booking flow.',
    deliverables: [
      'Luxury Spa UI Design',
      'Treatment & Ritual Menu',
      'Client Review Showcase',
      'Direct Booking & WhatsApp Flow',
    ],
    image: drSpaImg,
    imageAlt:
      'Hero photograph from Dr Spa Beauty and Wellness showing serene luxury spa interior and relaxation treatments in Ibara, Abeokuta',
    imageWidth: 800,
    imageHeight: 600,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'orchid-dental-care',
    title: 'Orchid Dental Care — Calm, Transparent Dentistry',
    client: 'Orchid Dental Care',
    category: 'Health & Wellness',
    year: '2026',
    role: 'Web Design & Frontend Build',
    isConcept: false,
    liveUrl: 'https://orchid-dental.vercel.app',
    projectFocus:
      'Interactive Smile Quiz, transparent written care plans, and dual-studio booking for Victoria Island & Lekki Phase 1.',
    summary:
      'A gentle, high-trust website for Orchid Dental Care serving patients across Victoria Island and Lekki Phase 1 in Lagos, covering cosmetic, restorative, orthodontic, and family dentistry.',
    challenge:
      'Patients comparing dental clinics want transparent care expectations, calm visual reassurance, and an easy way to book at their preferred branch without rushed clinical clutter.',
    approach:
      'Built an unhurried, editorial clinic experience featuring an interactive Smile Quiz, curated Smile Case Gallery, dedicated Victoria Island and Lekki Phase 1 location guides, and direct appointment booking.',
    deliverables: [
      'Dental & Wellness UI',
      'Interactive Smile Quiz',
      'Smile Case Gallery',
      'Dual-Studio Booking Flow',
    ],
    image: orchidDentalImg,
    imageAlt:
      'Hero photograph from Orchid Dental Care showing calm, patient-centered cosmetic and restorative dentistry in Lagos, Nigeria',
    imageWidth: 800,
    imageHeight: 600,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'eliza-reed-consultancy',
    title: 'Eliza Reed Advisory One-Page Site',
    client: 'Eliza Reed Consultancy',
    category: 'One-Page Sites',
    year: '2026',
    role: 'One-Page Site Concept',
    isConcept: true,
    projectFocus:
      'Focused single-page architecture delivering immediate credibility, a clear 3-step overview, and direct contact.',
    summary:
      'A fast, focused one-page website concept tailored for an independent professional consultant who needs to communicate expertise clearly and convert visitors on a single scroll.',
    challenge:
      'Solo professionals and specialists frequently overcomplicate their online presence with half-empty subpages that dilute their core message.',
    approach:
      'Distilled the entire client pitch into one sharp scroll: strong above-the-fold positioning, a 3-step process breakdown, and a direct inquiry button.',
    deliverables: [
      'Single-Page Architecture',
      'Conversion-Focused Copy Layout',
      '3-Step Service Summary',
      'Direct Inquiry Setup',
    ],
    image: onePageConsultantImg,
    imageAlt:
      'Concept one-page website for Eliza Reed Consultancy shown on an angled studio display with structured process and contact CTA',
    imageWidth: 800,
    imageHeight: 597,
    aspectClass: 'aspect-[4/3]',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    index: '01.',
    title: 'Business Lead Websites',
    description:
      'Mobile-first sites for growing businesses, contractors, and local service providers built to generate direct quote requests and client inquiries.',
  },
  {
    index: '02.',
    title: 'Health & Wellness Websites',
    description:
      'Calm, high-trust websites for clinics, dental practices, and wellness studios designed around clear consultation bookings and patient inquiries.',
  },
  {
    index: '03.',
    title: 'High-Converting One-Page Sites',
    description:
      'Focused one-page websites for professionals, consultants, and service providers who want a clean, fast online presence.',
  },
];

export const SERVICE_GUARANTEES: GuaranteeCard[] = [
  {
    step: '01',
    title: 'Fast Turnaround',
    detail:
      'Clear milestones from structure to launch without agency bloat. Focused one-page sites and service websites are delivered quickly so your business can start taking inquiries sooner.',
    highlight: 'Streamlined 3-7 days delivery workflow',
  },
  {
    step: '02',
    title: 'Mobile-First Design',
    detail:
      'Most local business, clinic, and wellness searches happen on a phone. Every page is engineered for fast loading, clean readability, and effortless thumb navigation.',
    highlight: 'Built for phone screens first',
  },
  {
    step: '03',
    title: 'Direct One-Tap Contact',
    detail:
      'Zero friction when visitors are ready to inquire. Clients can reach you seamlessly through clean contact forms, one-tap WhatsApp, direct phone call, or email right where they decide to book or request a quote.',
    highlight: 'Contact Forms, WhatsApp, Call & Email ready',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Scope & Structure',
    detail:
      'Map your core services, booking flow, and direct contact goals for business, health and wellness clinics, or one-page sites.',
  },
  {
    step: '02',
    title: 'Mobile-First Design',
    detail:
      'Shape calm, trustworthy layouts and concise messaging designed around how real clients browse on mobile and reach out.',
  },
  {
    step: '03',
    title: 'Launch & Lead Setup',
    detail:
      'Ship a fast, responsive website wired with direct contact options ready for everyday client inquiries.',
  },
];

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const TOOLKIT_GROUPS = [
  {
    label: 'Core Focus Areas',
    items: ['Business', 'Health & Wellness', 'One-Page Sites'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    question:
      'I already get customers through Instagram, Google Maps, or word of mouth — will a website actually bring more calls and bookings?',
    answer:
      "Social media and directories help people discover you, but a dedicated website converts that attention into action. When someone searches for a local business, clinic, or wellness studio, a fast site proves credibility in seconds, answers key questions clearly, and gives visitors direct quote and booking buttons without getting distracted by competitors' feeds.",
  },
  {
    id: 'faq-2',
    number: '02',
    question:
      'Is a one-page website enough for my business, or do I need a multi-page site?',
    answer:
      'If you offer a focused set of services, run a clinic or studio, or want a high-converting page for ads and social traffic, a well-structured one-page website is often faster, clearer, and converts better on phones than a cluttered multi-page site. If your business needs separate pages for projects, treatments, or services, we can build a clean multi-page layout instead.',
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'Most of my clients browse on their phones. How will my site look on mobile?',
    answer:
      'Every website is designed mobile-first. Pages load quickly, text is easy to read without zooming, and your direct contact and booking buttons stay within easy thumb reach.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'Can you connect my existing booking system, WhatsApp, or contact forms?',
    answer:
      'Yes. Whether you use Calendly, Acuity, a clinic/spa booking portal, or direct inquiry channels, we integrate your preferred contact path cleanly into the site.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'How long does it take to launch, and will I have to pay a monthly agency retainer?',
    answer:
      "Most one-page and small business sites go from initial concept to launch in 3 to 7 days. You pay a clear one-time project fee with no mandatory monthly agency retainers and once it's live, you own your website and domain outright.",
  },
  {
    id: 'faq-6',
    number: '06',
    question: 'How do we get started without risking money upfront?',
    answer:
      'Send over your business name, what you offer, and any links or photos you already have. We can put together a live preview so you can test the look, speed, and mobile experience on your own phone before committing to launch.',
  },
];
