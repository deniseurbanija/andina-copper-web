export interface NavigationItem {
  label: string
  href: string
  submenu?: NavigationItem[]
}

export interface Project {
  id: string
  name: string
  location: string
  country: string
  tagline: string
  highlights: string[]
  imageUrl: string
  link: string
}

export interface StockQuote {
  symbol: string
  exchange: string
  marketPrice: number
  changePercent: number
  currency: string
}

export const navigation: NavigationItem[] = [
  {
    label: 'Corporate',
    href: '/corporate/about-us',
    submenu: [
      { label: 'About us', href: '/corporate/about-us' },
      { label: 'Board of Directors', href: '/corporate/board-of-directors' },
      { label: 'Key Management and Advisors', href: '/corporate/key-management-and-advisors' },
      { label: 'Corporate Directory', href: '/corporate/corporate-directory' },
    ],
  },
  {
    label: 'Projects',
    href: '/projects/piuquenes-argentina',
    submenu: [
      { label: 'Piuquenes', href: '/projects/piuquenes-argentina' },
      { label: 'Cobrasco', href: '/projects/cobrasco-colombia' },
      { label: 'Mantau', href: '/projects/mantau-chile' },
    ],
  },
  {
    label: 'Investors',
    href: '/investors/presentation',
    submenu: [
      { label: 'Presentation', href: '/investors/presentation' },
      { label: 'Stock Quote', href: '/investors/stock-quote' },
      { label: 'Financial Statements', href: '/investors/financial-statements/2025' },
      { label: 'AGM', href: '/investors/agm' },
      { label: 'Feb 2026 LIFE Offering', href: '/investors/feb-2026-life-offering' },
      { label: 'South America', href: '/investors/south-america' },
    ],
  },
  {
    label: 'News',
    href: '/news/news-2026',
    submenu: [
      { label: 'News 2026', href: '/news/news-2026' },
      { label: 'News 2025', href: '/news/news-2025' },
      { label: 'News 2024', href: '/news/news-2024' },
      { label: 'News 2023', href: '/news/news-2023' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export const stockQuotes: StockQuote[] = [
  { symbol: 'ANDC', exchange: 'TSXV', marketPrice: 0.92, changePercent: 7.65, currency: 'CAD' },
  { symbol: 'ANDC', exchange: 'OTCQX', marketPrice: 0.68, changePercent: 5.12, currency: 'USD' },
]

export const projects: Project[] = [
  {
    id: 'piuquenes',
    name: 'PIUQUENES',
    location: 'San Juan Province',
    country: 'ARGENTINA',
    tagline: 'Newly Discovered Copper-Gold Porphyry Systems',
    highlights: [
      'Shallow high-grade Cu-Au porphyry systems with significant mineralized drill intervals.',
      'Tier 1 Belt — Elephant Country for Cu-Au Porphyry Deposits.',
      'Situated in a Tier-1 belt alongside Altar, Los Azules and El Pachon.',
      'Evidence for multiple porphyry centres from geology, alteration and geochemistry.',
      'Major upside with large parts of the tenement still untested.',
    ],
    imageUrl: '/images/piuquenes.jpg',
    link: '/projects/piuquenes-argentina',
  },
  {
    id: 'cobrasco',
    name: 'COBRASCO',
    location: 'Chocó Department',
    country: 'COLOMBIA',
    tagline: 'Major New Copper-Molybdenum Porphyry Discovery',
    highlights: [
      'Large Cu-Mo Porphyry System Confirmed by Multiple Long Mineralized Drilling Intercepts.',
      'Consistent Bornite-Rich Mineralization Associated with Potassic Alteration.',
      'Strong Correlation Between Geochemistry, Geophysics & Drilling.',
      'Extensive Cu-Mo Soil Anomalies Spanning ~3km².',
      'Multiple High-Priority Porphyry Targets Across the Concession.',
    ],
    imageUrl: '/images/cobrasco.jpg',
    link: '/projects/cobrasco-colombia',
  },
  {
    id: 'mantau',
    name: 'MANTAU',
    location: 'Antofagasta',
    country: 'CHILE',
    tagline: 'Early-Stage Opportunity Along the Chilean Coast Belt',
    highlights: [
      'High-grade Cu-Au samples up to 28.6% Cu and 5.9 g/t Au.',
      'Multiple mineralized trends over >3km.',
      'IOCG alteration with hematite, specularite and magnetite veining.',
      'Strong geochem + structural targets for follow-up.',
      'Largely untested tenement with significant upside.',
      "Adjacent to Marimaca's Pampa Medina discovery.",
    ],
    imageUrl: '/images/mantau.jpg',
    link: '/projects/mantau-chile',
  },
]

export const footerData = {
  description:
    'Andina Copper Corporation (formerly Pampa Metals Corporation) is a unique South America-focused copper explorer listed on the TSX Venture (TSXV:ANDC) and OTC (OTCQX:ANDC) exchanges. The Company holds two significant discoveries along the world\'s premier copper producing Andean porphyry belt in Argentina and Colombia, and a compelling undrilled copper-gold target in the prolific copper production district of the Coastal Cordillera of Chile.',
  contact: {
    address: 'Suite 1200 - 750 West Pender, Vancouver, BC, V6C 2T8',
    phone: '+1 (123) 456-7890',
    email: 'info@andinacopper.com',
  },
  legal: {
    disclaimer: '/disclaimer',
    privacyPolicy: '/privacy-policy',
  },
  copyright: '2026© Andina Copper | Website by Sandman Media — Vancouver',
}
