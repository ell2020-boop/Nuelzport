import darianPoolsideImg from '../assets/images/darian_poolside_real.webp';
import killingsworthHeroImg from '../assets/images/killingsworth_hero_real.webp';
import wellnessClinicImg from '../assets/images/work_wellness_clinic.webp';
import onePageConsultantImg from '../assets/images/work_one_page_consultant.webp';
import boutiqueHospitalityImg from '../assets/images/work_boutique_hospitality.webp';

export type PageId = 'home' | 'about';

export type SectionId = 'home' | 'works' | 'services' | 'about' | 'guarantees' | 'faq' | 'contact';

export type ProjectCategory =
  | 'All Work'
  | 'Business'
  | 'Real Estate'
  | 'Hospitality'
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
    context: 'Business, Real Estate, Hospitality, Health & Wellness',
  },
  {
    value: '10+',
    label: 'Sites Launched',
    context: 'Custom client builds & focused one-page sites',
  },
  { value: '4h', label: 'Response Window', context: 'Direct Quote Form Replies' },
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
    title: 'Killingsworth Homes — Architectural Real Estate',
    client: 'Killingsworth Homes',
    category: 'Real Estate',
    year: '2026',
    role: 'Web Design & Frontend Build',
    isConcept: false,
    liveUrl: 'https://killingsworthhomes.vercel.app',
    projectFocus:
      'Curated architectural residence showcase, principal-led advisory overview, and direct tour & 15-minute call booking.',
    summary:
      'An editorial architectural real estate and waterfront advisory website for Shaunda Killingsworth serving buyers and sellers across Sarasota, Winter Park, Longboat Key, and Naples, Florida.',
    challenge:
      'Independent luxury real estate advisors need an intentional, calm digital presence that highlights architectural curation and principal-led representation rather than a crowded brokerage template.',
    approach:
      'Crafted a minimalist light-stone gallery aesthetic pairing clean geometric typography with selected Florida residences, a transparent advisory workflow, and direct tour and call scheduling.',
    deliverables: [
      'Architectural Real Estate UI',
      'Curated Residence Showcase',
      'Principal-Led Advisory Flow',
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
    id: 'lumina-wellness-clinic',
    title: 'Lumina Wellness & Holistic Care Studio',
    client: 'Lumina Wellness Clinic',
    category: 'Health & Wellness',
    year: '2026',
    role: 'Brand & Booking UX Concept',
    isConcept: true,
    projectFocus:
      'Structured for calm patient confidence, clear treatment offerings, and frictionless consultation scheduling.',
    summary:
      'A calm, high-trust website concept for a health and wellness clinic built to make prospective clients comfortable booking their first session from mobile or desktop.',
    challenge:
      'Many clinic and therapy websites feel clinical or confusing, causing prospective patients to leave before selecting a practitioner or booking time.',
    approach:
      'Paired serene treatment-room imagery with clean service selection, readable practitioner details, and an immediately accessible booking panel.',
    deliverables: [
      'Clinic & Studio Web Design',
      'Treatment Overview Structure',
      'Consultation Booking Flow',
      'Accessible Typography System',
    ],
    image: wellnessClinicImg,
    imageAlt:
      'Concept website for Lumina Wellness Clinic presented on an aluminum laptop with calm treatment room visuals and consultation booking',
    imageWidth: 800,
    imageHeight: 597,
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
  {
    id: 'hospitality-showcase-placeholder',
    title: 'Hospitality Website Showcase',
    client: 'Boutique Hospitality',
    category: 'Hospitality',
    year: '2026',
    role: 'Hospitality Web Design',
    isConcept: false,
    isComingSoon: true,
    projectFocus:
      'Upcoming hospitality showcase highlighting atmosphere, menus or rooms, and direct table or stay reservations.',
    summary:
      'A dedicated hospitality showcase is currently in preparation. This slot is reserved for an upcoming hotel, dining, or lounge project.',
    challenge:
      'Hospitality venues need mobile-ready menus, room highlights, and effortless reservation access without slow third-party clutter.',
    approach:
      'Placeholder showcase slot reserved for an upcoming hospitality build—crafted around fast mobile browsing and direct reservation pathways.',
    deliverables: [
      'Hospitality UI Showcase',
      'Rooms & Menu Overview',
      'Direct Reservation Flow',
      'Mobile-First Performance',
    ],
    image: boutiqueHospitalityImg,
    imageAlt:
      'Preview layout placeholder for an upcoming hospitality website featuring warm dining room atmosphere and reservation flow',
    imageWidth: 800,
    imageHeight: 597,
    aspectClass: 'aspect-[4/3]',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    index: '01.',
    title: 'Business & Real Estate Websites',
    description:
      'Mobile-first sites for growing businesses, real estate advisors, contractors, and local service providers built to generate direct quote requests and client inquiries.',
  },
  {
    index: '02.',
    title: 'Health, Wellness & Hospitality Sites',
    description:
      'Calm, high-trust websites for clinics, wellness studios, boutique hotels, and hospitality venues designed around clear bookings and reservations.',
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
      'Most local service, real estate, wellness, and dining searches happen on a phone. Every page is engineered for fast loading, clean readability, and effortless thumb navigation.',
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
      'Map your core services, booking flow, and direct contact goals for business, real estate, wellness clinics, hospitality, or one-page sites.',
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
    items: ['Business', 'Real Estate', 'Health & Wellness', 'Hospitality', 'One-Page Sites'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    question:
      'I already get customers through Instagram, Google Maps, or word of mouth — will a website actually bring more calls and bookings?',
    answer:
      "Social media and directories help people discover you, but a dedicated website converts that attention into action. When someone searches for a local business, real estate advisor, clinic, or hospitality venue, a fast site proves credibility in seconds, answers key questions clearly, and gives visitors direct quote and booking buttons without getting distracted by competitors' feeds.",
  },
  {
    id: 'faq-2',
    number: '02',
    question:
      'Is a one-page website enough for my business, or do I need a multi-page site?',
    answer:
      'If you offer a focused set of services, run a clinic or studio, or want a high-converting page for ads and social traffic, a well-structured one-page website is often faster, clearer, and converts better on phones than a cluttered multi-page site. If your business needs separate pages for projects, listings, treatments, or rooms, we can build a clean multi-page layout instead.',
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
      'Yes. Whether you use Calendly, Acuity, a clinic/spa booking portal, reservation links, or direct inquiry channels, we integrate your preferred contact path cleanly into the site.',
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
