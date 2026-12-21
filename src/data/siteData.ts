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
  { label: 'OUR STORY', href: '#belief', previewImg: '/images/bento-1.jpg' },
  { label: 'PARTNER', href: '#pastors', previewImg: '/images/pastors-portrait.jpg' },
  { label: 'GATHERINGS', href: '#events', previewImg: '/images/bento-4.jpg' },
  { label: 'MENTORSHIP', href: '#discipleship', previewImg: '/images/discipleship.jpg' },
  { label: 'COLLECTIVES', href: '#community', previewImg: '/images/community-accent.jpg' },
];

export const SOCIAL_LINKS = [
  { label: 'INSTAGRAM', href: 'https://instagram.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'TIKTOK', href: 'https://tiktok.com' },
  { label: 'YOUTUBE', href: 'https://youtube.com' },
];

export const BELIEF_SLIDES: BeliefSlide[] = [
  { id: 1, before: 'WE ARE ', highlight: 'RADIANT', after: ' IN EVERY CITY' },
  { id: 2, before: 'WE MOVE WITH ', highlight: 'COURAGE', after: '' },
  { id: 3, before: 'WE BRING ', highlight: 'REAL JOY', after: ' TO OUR STREETS' },
  { id: 4, before: 'WE ARE ', highlight: 'ANCHORED', after: ' IN TRUTH' },
  { id: 5, before: 'WE LOVE TO ', highlight: 'CREATE', after: '' },
  { id: 6, before: 'WE ARE A ', highlight: 'PRAYING', after: ' PEOPLE' },
  { id: 7, before: '', highlight: 'CRAFT', after: ' IS A NON-NEGOTIABLE' },
  { id: 8, before: 'WE STAY ', highlight: 'STEADFAST', after: '' },
  { id: 9, before: '', highlight: 'DESIGN', after: ' IS OUR LANGUAGE AND WE SPEAK IT BOLDLY' },
  { id: 10, before: 'WE LOVE ', highlight: 'PEOPLE', after: ' AND BUILD AN INVITING TABLE' },
];

export const EVENTS: EventItem[] = [
  {
    id: 'midweek-prayer',
    title: 'MIDWEEK PRAYER & SOUND',
    schedule: 'EVERY TUESDAY / 7:00PM',
    onlineUrl: 'https://youtube.com',
    hasVenues: true,
  },
  {
    id: 'campus-collective',
    title: 'CAMPUS COLLECTIVE',
    schedule: 'EVERY WEDNESDAY / 6:30PM',
    hasVenues: true,
  },
  {
    id: 'sunday-gathering',
    title: 'SUNDAY GATHERING',
    schedule: 'EVERY SUNDAY / 10:30AM',
    onlineUrl: 'https://youtube.com',
    hasVenues: true,
  },
];

export const VENUES: VenueLocation[] = [
  {
    city: 'AUSTIN — EASTSIDE',
    name: 'LUMEN FOUNDRY',
    address: '412 East 5th Street, Suite 200, Austin, TX 78701',
    times: 'Sundays 10:30 AM • Tuesdays 7:00 PM',
    region: 'North America',
  },
  {
    city: 'TORONTO — QUEEN WEST',
    name: 'LUMEN TORONTO',
    address: '890 Queen Street West, Studio Hall, Toronto, ON',
    times: 'Sundays 10:30 AM EST',
    region: 'North America',
  },
  {
    city: 'LONDON — SHOREDITCH',
    name: 'LUMEN LONDON',
    address: '48 Redchurch Street, Shoreditch, London E2 7DP',
    times: 'Sundays 11:00 AM GMT • Tuesdays 7:00 PM GMT',
    region: 'Europe',
  },
  {
    city: 'BERLIN — MITTE',
    name: 'LUMEN BERLIN',
    address: 'Torstraße 112, 10119 Berlin, Germany',
    times: 'Sundays 11:00 AM CET',
    region: 'Europe',
  },
  {
    city: 'LIVESTREAM',
    name: 'GLOBAL DIGITAL HOUSE',
    address: 'YouTube Live & Spatial Audio Stream Worldwide',
    times: 'Sundays 10:30 AM CST • Tuesdays 7:00 PM CST',
    region: 'Online',
  },
];

export const COMMUNITY_ITEMS: CommunityItem[] = [
  {
    id: 'circles',
    title: 'CIRCLES',
    description: 'Neighborhood micro-communities where conversation, hospitality, and real life intersect every week.',
  },
  {
    id: 'creative-labs',
    title: 'CREATIVE LABS',
    description: 'Connect around shared craft—from film, sound design, and architecture to writing and visual arts.',
  },
  {
    id: 'cohorts',
    title: 'COHORTS',
    description: 'Seasonal spaces tailored to your rhythm of life—founders, students, creatives, and young families.',
  },
  {
    id: 'serve-teams',
    title: 'SERVE TEAMS',
    description: 'Step in with your gifts across stage production, hospitality, sound, photography, and city care.',
  },
];
