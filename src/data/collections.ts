
export const collections = [
  {
    id: 'dine',
    number: '01',
    name: 'DINE',
    subtitle: 'The Art of Gathering',
    description: 'Exceptional kitchens, dining spaces and the well-appointed home bar.',
    image: '/images/dine-hero.png',
  },
  {
    id: 'live',
    number: '02',
    name: 'LIVE',
    subtitle: 'Spaces to Inhabit',
    description: 'Considered furnishings and statement pieces for everyday living.',
    image: '/images/live-hero.png',
  },
  {
    id: 'retreat',
    number: '03',
    name: 'RETREAT',
    subtitle: 'The Private Sanctuary',
    description: 'Beautiful bedrooms and the quiet luxury of rest.',
    image: '/images/retreat-hero.png',
  },
  {
    id: 'relax',
    number: '04',
    name: 'RELAX',
    subtitle: 'Everyday Rituals',
    description: 'Refined bathing spaces and thoughtfully selected bathroom furnishings.',
    image: '/images/relax-hero.png',
  },
  {
    id: 'embrace',
    number: '05',
    name: 'EMBRACE',
    subtitle: 'For Those We Love',
    description: 'Beautifully considered spaces for children and cherished companions.',
    image: '/images/embrace-hero.png',
  },
  {
    id: 'invite',
    number: '06',
    name: 'INVITE',
    subtitle: 'The Gracious Welcome',
    description: 'Guest spaces and thoughtful details for the art of hosting.',
    image: '/images/invite-hero.png',
  },
  {
    id: 'expand',
    number: '07',
    name: 'EXPAND',
    subtitle: 'Beyond the Threshold',
    description: 'Exceptional outdoor living, gardens and architectural retreats.',
    image: '/images/expand-hero.png',
  },
];

export type Collection = (typeof collections)[number];

export const getCollectionById = (id: string) =>
  collections.find((collection) => collection.id === id);
