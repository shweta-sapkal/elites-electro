
// =====================================================================
//  CENTRAL SITE CONFIGURATION — edit contact details HERE only.
//  Source of truth: the company visiting card (Sonam Pawar).
//  Items marked VERIFY differ between the visiting card and the profile
//  PDF, or could not be fully confirmed — confirm with the company
//  before publishing.
// =====================================================================

export const SITE = {
  name: 'Elites Electro Engineers Pvt. Ltd.',
  short: 'EEE',

  // GitHub Pages website URL
  url: 'https://shweta-sapkal.github.io/elites-electro',

  tagline: 'Engineering Safer Buildings Through Reliable Fire Protection Solutions',

  description:
    'Elites Electro Engineers Pvt. Ltd. is a fire protection and life safety engineering company offering design, hydraulic calculations, drawings, BOQ and execution support.',

  // GitHub Pages compatible asset paths
logo: `${import.meta.env.BASE_URL}logo/eee-logo.png`,
ogImage: '/images/og-cover.jpg',
}

export const CONTACT = {
  person: {
    name: 'Sonam Pawar',
    role: 'Design Consultant – Fire and Life Safety',
  },

  // Phones from the visiting card.
  // VERIFY: the company profile PDF lists 9405363136
  // instead of 9112921854 as the second number.
  phones: [
    { display: '+91 93073 15042', tel: '+919307315042' },
    { display: '+91 91129 21854', tel: '+919112921854' },
  ],

  // Emails from the visiting card.
  // VERIFY: the profile PDF lists only the first one.
  emails: [
    'elite.electricale@gmail.com',
    'sales.elitepvtld@gmail.com',
  ],

  // Primary enquiry email
  primaryEmail: 'elite.electricale@gmail.com',

  // WhatsApp number in international format, digits only.
  whatsapp: '919307315042',

  offices: [
    {
      type: 'Branch Office',
      city: 'Pune',
      lines: [
        'Office No. 404, 4th Floor, B-Building,',
        'Mango Nest Commercial Complex,',
        'Opp. Shell Petrol Pump, Sinhagad Road,',
        'Pune, Maharashtra 411041',
      ],
      mapQuery: 'Mango Nest Commercial Complex, Sinhagad Road, Pune 411041',
    },
    {
      type: 'Registered Office',
      city: 'Sangli',
      lines: [
        '159, Balkrishna Nagar,',
        'Sangli, Maharashtra',
      ],
      mapQuery: '159 Balkrishna Nagar, Sangli, Maharashtra',
    },
  ],
}

// =====================================================================
//  ENQUIRY FORM CONFIGURATION
//  Configure Formspree ID when ready.
//  If empty, the form falls back to the visitor's email app (mailto).
// =====================================================================

export const FORM = {
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || '',
}

export const waLink = (
  text = 'Hello Elites Electro Engineers, I would like to discuss a fire protection project.'
) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export const mapsLink = (q) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

// =====================================================================
//  NAVIGATION
// =====================================================================

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about/' },
  { label: 'Services', to: '/services/' },
  { label: 'Industries', to: '/industries/' },
  {
    label: 'Expertise',
    children: [
      { label: 'Engineering Process', to: '/engineering-process/' },
      { label: 'Design & Technology', to: '/design-technology/' },
      { label: 'Codes & Standards', to: '/codes-standards/' },
      { label: 'Certifications', to: '/certifications/' },
    ],
  },
  { label: 'Projects', to: '/clients-projects/' },
  { label: 'Contact', to: '/contact/' },
]

// =====================================================================
//  ALL WEBSITE ROUTES
// =====================================================================

export const ALL_ROUTES = [
  '/',
  '/about/',
  '/services/',
  '/industries/',
  '/engineering-process/',
  '/design-technology/',
  '/codes-standards/',
  '/clients-projects/',
  '/certifications/',
  '/contact/',
  '/privacy-policy/',
]
// GitHub Pages compatible image paths
export const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`