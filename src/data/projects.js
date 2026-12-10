// Add new projects here: they appear automatically in the gallery and filters.
// `featured: true` shows a project in the homepage "Selected Work" section.
// `role` is only filled where the contribution is confirmed; otherwise a neutral PM-delivery line is used.
const ROLE_CONFIRMED = 'Managed design, development and launch'
const ROLE_GENERAL = 'Project management and delivery coordination'

export const filters = ['All', 'Healthcare', 'Wellness', 'Medical Aesthetics', 'Digital Platforms', 'Other Projects']

export const projects = [
  {
    id: 'ecka-health',
    name: 'Ecka Health',
    url: 'https://eckahealth.com/',
    categoryLabel: 'Healthcare / Digital Health',
    tags: ['Healthcare'],
    image: `${import.meta.env.BASE_URL}projects/ecka.webp`,
    alt: 'Ecka Health website homepage showing doctor-led online treatment plans',
    description: 'An online telehealth platform offering doctor-led treatment plans, from NAD+ and sexual wellness to hormone balance and weight loss, starting with a short online health assessment.',
    role: ROLE_CONFIRMED,
    featured: true,
  },
  {
    id: 'ruma-medical',
    name: 'RUMA Medical',
    url: 'https://ruma.com/',
    categoryLabel: 'Medical Aesthetics / Wellness',
    tags: ['Medical Aesthetics', 'Wellness'],
    image: `${import.meta.env.BASE_URL}projects/ruma.webp`,
    alt: 'RUMA Medical website homepage for a medical aesthetics practice in Lehi, Utah',
    description: 'Website for a medical aesthetics and wellness practice in Lehi, UT, including WooCommerce functionality.',
    role: ROLE_CONFIRMED,
    featured: true,
  },
  {
    id: 'elara',
    name: 'Elara',
    url: 'https://withelara.com/',
    categoryLabel: "Women's Wellness / Healthcare",
    tags: ['Healthcare', 'Wellness'],
    image: `${import.meta.env.BASE_URL}projects/elara.webp`,
    alt: "Elara women's wellness website homepage",
    description: "An online women's wellness and healthcare brand covering medical weight loss, healthy aging, sexual wellness and hair health.",
    role: ROLE_GENERAL,
    featured: true,
  },
  {
    id: 'medspa-maps',
    name: 'Medspa Maps',
    url: 'https://www.medspamaps.com/',
    categoryLabel: 'Directory / Digital Platform',
    tags: ['Digital Platforms'],
    image: `${import.meta.env.BASE_URL}projects/medspamaps.webp`,
    alt: 'Medspa Maps directory homepage for finding local medspas',
    description: 'A directory and patient-education platform featuring 600+ MedSpa practices across the U.S.',
    role: ROLE_CONFIRMED,
    featured: true,
  },
  {
    id: 'sage-and-silence',
    name: 'Sage & Silence',
    url: 'https://www.sageandsilence.com/',
    categoryLabel: 'Wellness / Content',
    tags: ['Wellness'],
    image: `${import.meta.env.BASE_URL}projects/sageandsilence.webp`,
    alt: 'Sage & Silence website homepage for an Ayurvedic and integrative care practice',
    description: 'Website for an Ayurvedic and integrative care practice in Missoula, MT, with services, products and a content blog.',
    role: ROLE_GENERAL,
    featured: true,
  },
  {
    id: 'vive4me',
    name: 'Vive4Me',
    url: 'https://vive4me.com/',
    categoryLabel: 'Wellness / Aesthetics',
    tags: ['Wellness', 'Medical Aesthetics'],
    image: '/projects/vive4me.webp',
    alt: 'VIVE Med Spa website homepage in Verona, Wisconsin',
    description: 'Website for VIVE Med Spa in Verona, WI, covering medical aesthetics, weight loss and hormone therapy services.',
    role: ROLE_GENERAL,
    featured: true,
  },
]
