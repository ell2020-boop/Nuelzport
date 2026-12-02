export type PageId = 'home' | 'about';

export type SectionId = 'home' | 'works' | 'services' | 'about' | 'guarantees' | 'faq' | 'contact';

export type ProjectCategory =
  | 'All Work'
  | 'Home Services'
  | 'Real Estate'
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
  liveUrl?: string;
  projectFocus: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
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
  name: 'FlameFix',
  agencyName: 'FlameFix Web Design',
  founderName: 'Fortune Allwell',
  founderRole: 'CEO, FlameFix Web Design',
  title: 'FlameFix Web Design · Fortune Allwell, CEO',
  whatsappUrl: 'https://wa.me/+2348144771422',
  whatsappDisplay: '+234 814 477 1422',
  location: 'Remote Worldwide',
  availability: 'Accepting client projects',
};

export const PROOF_METRICS = [
  { value: '2+', label: 'Years Designing', context: 'Business, Home services, One-page, Hospitality, Health & Wellness sites' },
  { value: '5', label: 'Core Niches', context: 'Business, Home services, Hospitality, Health & One-page sites' },
  { value: '4h', label: 'Response Window', context: 'Direct Quote Form Replies' },
  { value: '100%', label: 'Mobile-First Builds', context: 'One-Tap Call, WhatsApp, Email & Contact Form' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'darian-home-services',
    title: 'Darian Home Services — CSRA Landscaping',
    client: 'Darian Home Services',
    category: 'Home Services',
    year: '2026',
    role: 'Web Design & Full-Stack Build',
    isConcept: false,
    liveUrl: 'https://darianlandscaping.vercel.app',
    projectFocus:
      'Interactive before-and-after yard slider, CSRA field photo & video gallery, and direct SMS quick-quote builder.',
    summary:
      "A mobile-first lead-generation site for Darian Brown's CSRA landscaping business, highlighting tree pruning, hedge trimming, planting, and yard cleanups with instant Call, Text, and Messenger inquiries.",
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
    image: '/src/assets/images/darian_poolside_real.jpg',
    imageAlt:
      'Real landscaping photo from Darian Home Services showing poolside hedge trimming beside a stone waterfall',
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
    image: '/src/assets/images/killingsworth_hero_real.jpg',
    imageAlt:
      'Real architectural Florida coastal residence photo from Killingsworth Homes showing board-formed concrete, travertine terrace, and infinity pool',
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
    image: '/src/assets/images/work_wellness_clinic_1795574872364.jpg',
    imageAlt:
      'Concept website for Lumina Wellness Clinic presented on an aluminum laptop with calm treatment room visuals and consultation booking',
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
      'Distilled the entire client pitch into one sharp scroll: strong above-the-fold positioning, a 3-step process breakdown, and a direct one-tap contact button.',
    deliverables: [
      'Single-Page Architecture',
      'Conversion-Focused Copy Layout',
      '3-Step Service Summary',
      'One-Tap Inquiry Setup',
    ],
    image: '/src/assets/images/work_one_page_consultant_1795574873668.jpg',
    imageAlt:
      'Concept one-page website for Eliza Reed Consultancy shown on an angled studio display with structured process and contact CTA',
    aspectClass: 'aspect-[4/3]',
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    index: '01.',
    title: 'Business & Home Service Websites',
    description:
      'Mobile-first sites for growing businesses, contractors, home remodelers, and local service providers built to generate calls, quote requests, and WhatsApp leads.',
  },
  {
    index: '02.',
    title: 'Health, Wellness & Hospitality Sites',
    description:
      'Calm, high-trust websites for clinics, wellness studios, hotels, and dining/hospitality venues designed to drive bookings and reservations.',
  },
  {
    index: '03.',
    title: 'High-Converting One-Page Sites',
    description:
      'Focused one-page websites for professionals, consultants, and service providers who want a clean, fast online presence.',
  },
  {
    index: '04.',
    title: 'Mobile Optimization & Direct Lead Setup',
    description:
      'Fast mobile performance and direct one-tap WhatsApp, Call, and Email actions.',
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
      'Most local service, wellness, and dining searches happen on a phone. Every page is engineered for fast loading, clean readability, and effortless thumb navigation.',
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
      'Map your core services, booking flow, and direct contact goals for business, home services, wellness clinics, single-venue hospitality, or one-page sites.',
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
      'Ship a fast, responsive website wired with clean one-tap WhatsApp, Call, and Email actions ready for everyday client inquiries.',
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
    items: ['Business', 'Home Services', 'Health & Wellness', 'Boutique Hotels & Dining', 'One-Page Sites'],
  },
  {
    label: 'Design & Build Stack',
    items: ['Figma', 'React & TypeScript', 'Tailwind CSS', 'Mobile UX', 'Direct Lead Setup'],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    question:
      'I already get customers through Instagram, Google Maps, or word of mouth. Why do I need a website?',
    answer:
      "Social media and directories help people discover you, but a dedicated website closes the deal. When someone searches for a local business, contractor, clinic, spa, or boutique hotel, a clean, fast website proves you are established, answers their key questions in seconds, and gives them one-tap WhatsApp, Call, or Booking buttons without getting distracted by competitors' feeds.",
  },
  {
    id: 'faq-2',
    number: '02',
    question:
      'Will my website actually bring in more calls, quotes, or bookings or just sit there looking pretty?',
    answer:
      'Every site we build is structured around action, not decoration. From clear service breakdowns and trust signals to prominent Request a Quote, Book an Appointment, or Reserve Now buttons on mobile, your visitors always have a direct, effortless way to reach you.',
  },
  {
    id: 'faq-3',
    number: '03',
    question:
      'Is a one-page website enough for my business, or do I need a multi-page site?',
    answer:
      'If you offer a focused set of services, run a clinic or studio, or want a high-converting page for ads and social traffic, a well-structured one-page website is often faster, clearer, and converts better on phones than a cluttered multi-page site. If your business needs separate pages for projects, treatments, menus, rooms, or service areas, we can build a clean multi-page layout instead.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'Most of my clients browse on their phones. How will my site look on mobile?',
    answer:
      'Every website is designed mobile-first. Pages load quickly, text is easy to read without zooming, and your phone number, WhatsApp chat, and booking links stay within easy thumb reach.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'Can you connect my existing booking system, WhatsApp, or contact forms?',
    answer:
      'Yes. Whether you use Calendly, Acuity, a clinic/spa booking portal, OpenTable/reservation links, or prefer direct WhatsApp and phone inquiries, we integrate your preferred contact path cleanly into the site.',
  },
  {
    id: 'faq-6',
    number: '06',
    question: "What if I don't have professional photos or written copy ready yet?",
    answer:
      "You don't need to have everything figured out before we start. We help structure and refine your messaging so it speaks clearly to your ideal clients, and we can build out a clean layout using your existing photos (or curated placeholders while you gather new ones).",
  },
  {
    id: 'faq-7',
    number: '07',
    question: 'How long does it take to launch, and will I have to pay a monthly agency retainer?',
    answer:
      "Most one-page and small business sites go from initial concept to launch in 3 to 7 days. You pay a clear one-time project fee with no mandatory monthly agency retainers and once it's live, you own your website and domain outright.",
  },
  {
    id: 'faq-8',
    number: '08',
    question: 'How do we get started without risking money upfront?',
    answer:
      'Send over your business name, what you offer, and any links or photos you already have. We can put together a live preview so you can test the look, speed, and mobile experience on your own phone before committing to launch.',
  },
];
