export const site = {
  name: 'Aeroflowrecord',
  description:
    'Aeroflowrecord, label musical indépendant. Découvrez le catalogue, les artistes et les actualités du label, ou proposez votre musique.',
}

export const contactForm = {
  name: 'contact-aeroflowrecord',
  email: 'aeroflowrecord@gmail.com',
}

type Feature = {
  id: string
  title: string
  category?: string
  image: string
  description?: string
  links?: readonly { label: string; url: string }[]
}

type Artist = Feature & { example?: boolean }
type Release = Feature & {
  artist: string
  format: string
  example?: boolean
}

export const releases: readonly Release[] = [
  {
    id: 'more-than-addicted',
    title: 'More than Addicted',
    artist: 'Zane Karter',
    format: 'Album',
    image: '/img/more-than-addicted.webp',
    links: [{ label: 'Liens d’écoute', url: 'https://linktr.ee/ZaneKarter' }],
  },
]

export const artists: readonly Artist[] = [
  {
    id: 'zane-karter',
    title: 'Zane Karter',
    image: '/img/zane-karter.webp',
    links: [{ label: 'Site officiel', url: 'https://www.ZaneKarter.online' }],
  },
]

export const news = [
  {
    id: 'site-du-label',
    category: 'Le label',
    title: 'Bienvenue chez Aeroflowrecord',
    description:
      'Le site réunit le catalogue, les artistes et les nouvelles du label. Retrouvez ici les prochaines annonces et les nouvelles parutions.',
  },
  {
    id: 'soumettre-une-demo',
    category: 'Démos',
    title: 'Comment nous proposer un morceau',
    description:
      'Partagez un lien d’écoute accessible, accompagné de quelques lignes sur votre projet. Un morceau ou une courte sélection suffit pour une première écoute.',
    link: { label: 'Proposer une démo', href: '#contact' },
  },
]
