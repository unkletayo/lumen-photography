export interface BeliefSlide {
  id: number;
  before: string;
  highlight: string;
  after: string;
}

export interface EventItem {
  id: string;
  title: string;
  schedule: string;
  onlineUrl?: string;
  hasVenues: boolean;
}

export interface VenueLocation {
  city: string;
  name: string;
  address: string;
  times: string;
  region: 'North America' | 'Europe' | 'Online';
}

export interface CommunityItem {
  id: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  previewImg: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '#hero', previewImg: '/images/hero-bg.jpg' },
  { label: 'MANIFESTO', href: '#manifesto', previewImg: '/images/bento-1.jpg' },
  { label: 'DIRECTORS', href: '#directors', previewImg: '/images/directors-portrait.jpg' },
  { label: 'EXHIBITIONS', href: '#exhibitions', previewImg: '/images/bento-4.jpg' },
  { label: 'WORKSHOPS', href: '#workshops', previewImg: '/images/workshops.jpg' },
  { label: 'COLLECTIVE', href: '#collective', previewImg: '/images/community-accent.jpg' },
];

export const SOCIAL_LINKS = [
  { label: 'INSTAGRAM', href: 'https://instagram.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'TIKTOK', href: 'https://tiktok.com' },
  { label: 'YOUTUBE', href: 'https://youtube.com' },
];

export const BELIEF_SLIDES: BeliefSlide[] = [
  { id: 1, before: 'WE CHASE ', highlight: 'NATURAL LIGHT', after: ' IN EVERY FRAME' },
  { id: 2, before: 'WE SHOOT WITH ', highlight: 'INTENTION', after: '' },
  { id: 3, before: 'WE BRING ', highlight: 'RAW HONESTY', after: ' TO EVERY PORTRAIT' },
  { id: 4, before: 'WE ARE ', highlight: 'OBSESSED', after: ' WITH GRAIN' },
  { id: 5, before: 'WE LOVE TO ', highlight: 'DEVELOP', after: '' },
  { id: 6, before: 'WE ARE A ', highlight: 'CURIOUS', after: ' STUDIO' },
  { id: 7, before: '', highlight: 'CRAFT', after: ' IS A NON-NEGOTIABLE' },
  { id: 8, before: 'WE STAY ', highlight: 'ANALOG', after: '' },
  { id: 9, before: '', highlight: 'COMPOSITION', after: ' IS OUR LANGUAGE AND WE SPEAK IT BOLDLY' },
  { id: 10, before: 'WE FRAME ', highlight: 'STORIES', after: ' THAT OUTLIVE THE MOMENT' },
];

export const EVENTS: EventItem[] = [
  {
    id: 'darkroom-open-lab',
    title: 'DARKROOM OPEN LAB',
    schedule: 'EVERY TUESDAY / 7:00PM',
    onlineUrl: 'https://youtube.com',
    hasVenues: true,
  },
  {
    id: 'portfolio-critique',
    title: 'PORTFOLIO CRITIQUE',
    schedule: 'EVERY WEDNESDAY / 6:30PM',
    hasVenues: true,
  },
  {
    id: 'gallery-walk-talk',
    title: 'GALLERY WALK & TALK',
    schedule: 'EVERY SUNDAY / 11:00AM',
    onlineUrl: 'https://youtube.com',
    hasVenues: true,
  },
];

export const VENUES: VenueLocation[] = [
  {
    city: 'AUSTIN — EASTSIDE',
    name: 'LUMEN DARKROOM & GALLERY',
    address: '412 East 5th Street, Suite 200, Austin, TX 78701',
    times: 'Sundays 11:00 AM • Tuesdays 7:00 PM',
    region: 'North America',
  },
  {
    city: 'TORONTO — QUEEN WEST',
    name: 'LUMEN STUDIO TORONTO',
    address: '890 Queen Street West, Studio Hall, Toronto, ON',
    times: 'Sundays 11:00 AM EST',
    region: 'North America',
  },
  {
    city: 'LONDON — SHOREDITCH',
    name: 'LUMEN PRINT HOUSE',
    address: '48 Redchurch Street, Shoreditch, London E2 7DP',
    times: 'Sundays 11:00 AM GMT • Tuesdays 7:00 PM GMT',
    region: 'Europe',
  },
  {
    city: 'BERLIN — MITTE',
    name: 'LUMEN PROJEKTRAUM',
    address: 'Torstraße 112, 10119 Berlin, Germany',
    times: 'Sundays 11:00 AM CET',
    region: 'Europe',
  },
  {
    city: 'LIVESTREAM',
    name: 'LUMEN DIGITAL ARCHIVE',
    address: '4K Lecture Stream & Behind-the-Lens Breakdowns',
    times: 'Sundays 11:00 AM CST • Tuesdays 7:00 PM CST',
    region: 'Online',
  },
];

export const COMMUNITY_ITEMS: CommunityItem[] = [
  {
    id: 'print-clubs',
    title: 'PRINT CLUBS',
    description:
      'Neighborhood print-swap circles where photographers share contact sheets, critique work, and trade silver-gelatin prints.',
  },
  {
    id: 'darkroom-labs',
    title: 'DARKROOM LABS',
    description:
      'Hands-on analog processing, medium-format scanning, studio lighting setups, and color-grading sessions.',
  },
  {
    id: 'cohorts',
    title: 'COHORTS',
    description:
      'Focused seasonal groups for documentary, editorial portrait, architectural, and street photographers.',
  },
  {
    id: 'production-crews',
    title: 'PRODUCTION CREWS',
    description:
      'Collaborate on editorial shoots, gallery curation, zine publishing, and exhibition lighting.',
  },
];
