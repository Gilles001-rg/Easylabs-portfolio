export type Lang = 'fr' | 'en'

export interface Offer {
  index: string
  name: string
  badge?: string
  body: string
}

export interface Work {
  code: string
  name: string
  kind: string
  body: string
  stack: string
  /** chemin de la capture optimisée dans public/work/ */
  image: string
  url?: string
  /** true → les captures doivent rester en données de démonstration uniquement */
  demoOnly?: boolean
}

export interface Contact {
  label: string
  value: string
  href?: string
}

export interface Copy {
  nav: { work: string; offers: string; why: string; contact: string }
  hero: {
    eyebrow: string
    titleLead: string
    titleAccent: string
    sub: string
    cta1: string
    cta2: string
    sequenceLabel: string
  }
  offers: { title: string; items: Offer[] }
  work: { title: string; items: Work[]; shotLabel: string; demoTag: string; visit: string }
  why: { title: string; lead: string; points: { label: string; text: string }[] }
  cta: { title: string; text: string; button: string }
  footer: {
    brand: string
    founder: string
    location: string
    contact: Contact[]
  }
}

const EMAIL = 'Easygroupe12@gmail.com'
const WHATSAPP_NUMBER = '22890232626'
const WHATSAPP_DISPLAY = '+228 90 23 26 26'
const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const content: Record<Lang, Copy> = {
  fr: {
    nav: { work: 'Réalisations', offers: 'Offres', why: 'Pourquoi', contact: 'Contact' },
    hero: {
      eyebrow: 'EASY LABS · Studio produit',
      titleLead: 'Des plateformes complètes, livrées prêtes à ',
      titleAccent: 'encaisser.',
      sub: "Je conçois et développe des applications web et e-commerce fonctionnelles, avec paiement intégré et console d'administration, pour les fondateurs qui veulent lancer vite, sans équipe technique.",
      cta1: 'Voir mes réalisations',
      cta2: 'Discutons de votre projet',
      sequenceLabel: 'mise en service',
    },
    offers: {
      title: 'Trois façons de travailler ensemble',
      items: [
        {
          index: '01',
          name: 'MVP Sprint',
          body: "Une application web ou un site fonctionnel autour de votre idée centrale. Design soigné, livré en 2 à 3 semaines. L'essentiel pour valider votre concept et le mettre entre les mains de vos premiers utilisateurs.",
        },
        {
          index: '02',
          name: 'MVP + Paiements',
          badge: 'le plus demandé',
          body: "Tout le MVP Sprint, plus l'intégration d'un paiement réel : carte bancaire (Stripe) pour l'international, ou crypto / Mobile Money selon votre marché. Votre produit encaisse dès le premier jour.",
        },
        {
          index: '03',
          name: 'Build & Care',
          body: "Une fois lancé, je garde votre produit vivant : corrections, évolutions, déploiements et suivi technique. Vous restez propriétaire de votre infrastructure, je m'occupe de la faire tourner.",
        },
      ],
    },
    work: {
      title: 'Des produits réels, en production.',
      shotLabel: 'capture produit',
      demoTag: 'données de démonstration',
      visit: 'Visiter',
      items: [
        {
          code: 'LDD',
          image: '/work/derby.webp',
          name: 'Le Derby Digital',
          kind: "Plateforme d'événement & système d'inscription",
          body: "Le plus grand rassemblement tech du Togo (800+ participants attendus) avait besoin d'une présence en ligne premium et d'un parcours d'inscription fluide. J'ai construit un site événementiel complet : design sur-mesure, inscription multi-étapes, confirmation WhatsApp, paiement Mobile Money, galerie et témoignages.",
          stack: 'Next.js · Vercel · design responsive sur-mesure',
          url: 'lederbydigital.com',
        },
        {
          code: 'VMR',
          image: '/work/vertmarches.webp',
          name: 'Vert Marchés',
          kind: "Média crypto & plateforme d'outils financiers",
          body: "Un média crypto premium pour l'Afrique francophone, avec espace membres payant et outils d'investissement adaptés au marché local. J'ai développé une plateforme éditoriale complète : back-office de publication, abonnement Premium, et des outils interactifs en temps réel (convertisseur crypto/FCFA, comparateur P2P, simulateur DCA, alertes de prix).",
          stack: 'Next.js · Supabase (base, auth, storage) · abonnement payant · Vercel',
          url: 'vertmarches.com',
        },
        {
          code: 'CAE',
          image: '/work/cae.webp',
          name: 'CAE Exchange',
          kind: 'Plateforme d\'échange crypto / FCFA multi-pays',
          body: "Une plateforme d'échange USDT/FCFA couvrant 6 pays d'Afrique de l'Ouest, avec paiement des fournisseurs en Chine. J'ai construit l'ensemble : intégration de 5 solutions Mobile Money, tarification par pays, gestion des actifs crypto, et une console d'administration complète pour piloter toutes les opérations.",
          stack: 'React + Vite · Supabase · Vercel · intégrations Mobile Money',
          demoOnly: true,
        },
      ],
    },
    why: {
      title: 'Pas une maquette. Un produit que vous pilotez.',
      lead: "La plupart des prestataires livrent une façade jolie mais figée. Vous revenez les voir pour le moindre changement. Je livre des plateformes autonomes : une interface publique et une console d'administration depuis laquelle vous gérez votre contenu, vos prix et vos utilisateurs vous-même.",
      points: [
        { label: 'Produit complet', text: 'interface publique + back-office, pas seulement une vitrine.' },
        { label: 'Paiement intégré', text: 'votre produit encaisse réellement, dès le lancement.' },
        { label: 'Vous gardez le contrôle', text: 'votre infrastructure, vos comptes, vos données.' },
        { label: 'Bilingue & international', text: 'je travaille en français et en anglais.' },
      ],
    },
    cta: {
      title: 'Vous avez une idée ? Parlons-en.',
      text: "Décrivez-moi votre projet en quelques lignes. Je vous réponds avec une première piste concrète, pas un devis générique.",
      button: 'Démarrer la conversation',
    },
    footer: {
      brand: 'EASY LABS · Studio produit',
      founder: 'Fondé par Gilles Fanuel PORPORTY',
      location: 'Lomé, Togo · Disponible pour des projets dans le monde entier.',
      contact: [
        { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
        {
          label: 'WhatsApp',
          value: WHATSAPP_DISPLAY,
          href: waLink(
            "Bonjour Gilles, je vous contacte depuis votre portfolio EASY LABS. J'aimerais discuter d'un projet avec vous.",
          ),
        },
        { label: 'LinkedIn', value: 'in/gil-fanuel', href: 'https://www.linkedin.com/in/gil-fanuel/' },
      ],
    },
  },

  en: {
    nav: { work: 'Work', offers: 'Services', why: 'Why', contact: 'Contact' },
    hero: {
      eyebrow: 'EASY LABS · Product Studio',
      titleLead: 'Complete platforms, shipped ready to ',
      titleAccent: 'get paid.',
      sub: 'I design and build functional web and e-commerce apps, with payments and an admin console built in, for founders who want to launch fast, without a tech team.',
      cta1: 'See my work',
      cta2: "Let's talk about your project",
      sequenceLabel: 'going live',
    },
    offers: {
      title: 'Three ways to work together',
      items: [
        {
          index: '01',
          name: 'MVP Sprint',
          body: 'A working web app or site built around your core idea. Polished design, delivered in 2 to 3 weeks. Everything you need to validate your concept and put it in front of your first users.',
        },
        {
          index: '02',
          name: 'MVP + Payments',
          badge: 'most requested',
          body: 'Everything in MVP Sprint, plus real payment integration: card payments (Stripe) for international markets, or crypto / Mobile Money depending on your market. Your product takes money from day one.',
        },
        {
          index: '03',
          name: 'Build & Care',
          body: "Once you're live, I keep your product healthy: fixes, new features, deployments and technical monitoring. You stay the owner of your infrastructure, and I keep it running.",
        },
      ],
    },
    work: {
      title: 'Real products, in production.',
      shotLabel: 'product screenshot',
      demoTag: 'demo data',
      visit: 'Visit',
      items: [
        {
          code: 'LDD',
          image: '/work/derby.webp',
          name: 'Le Derby Digital',
          kind: 'Event platform & registration system',
          body: "Togo's largest tech gathering (800+ expected attendees) needed a premium online presence and a smooth registration flow. I built a complete event site: custom design, multi-step registration, WhatsApp confirmation, Mobile Money payment, gallery and testimonials.",
          stack: 'Next.js · Vercel · custom responsive design',
          url: 'lederbydigital.com',
        },
        {
          code: 'VMR',
          image: '/work/vertmarches.webp',
          name: 'Vert Marchés',
          kind: 'Crypto media & financial tools platform',
          body: 'A premium crypto media outlet for French-speaking Africa, with a paid membership area and investment tools built for the local market. I developed a full editorial platform: publishing back-office, Premium subscription, and real-time interactive tools (crypto/FCFA converter, P2P comparator, DCA simulator, price alerts).',
          stack: 'Next.js · Supabase (database, auth, storage) · paid subscription · Vercel',
          url: 'vertmarches.com',
        },
        {
          code: 'CAE',
          image: '/work/cae.webp',
          name: 'CAE Exchange',
          kind: 'Multi-country crypto / FCFA exchange platform',
          body: 'A USDT/FCFA exchange platform covering 6 West African countries, with supplier payments to China. I built the whole thing: integration of 5 Mobile Money solutions, per-country pricing, crypto asset management, and a full admin console to run every operation.',
          stack: 'React + Vite · Supabase · Vercel · Mobile Money integrations',
          demoOnly: true,
        },
      ],
    },
    why: {
      title: 'Not a mockup. A product you run yourself.',
      lead: 'Most providers deliver a pretty but frozen front-end. You come back to them for every little change. I deliver self-sufficient platforms: a public interface and an admin console where you manage your content, pricing and users yourself.',
      points: [
        { label: 'Complete product', text: 'front-end + back-office, not just a landing page.' },
        { label: 'Payments built in', text: 'your product actually takes money, from launch.' },
        { label: 'You stay in control', text: 'your infrastructure, your accounts, your data.' },
        { label: 'Bilingual & international', text: 'I work in both French and English.' },
      ],
    },
    cta: {
      title: "Got an idea? Let's talk.",
      text: "Tell me about your project in a few lines. I'll come back with a concrete first idea, not a generic quote.",
      button: 'Start the conversation',
    },
    footer: {
      brand: 'EASY LABS · Product Studio',
      founder: 'Founded by Gilles Fanuel PORPORTY',
      location: 'Lomé, Togo · Available for projects worldwide.',
      contact: [
        { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
        {
          label: 'WhatsApp',
          value: WHATSAPP_DISPLAY,
          href: waLink(
            "Hello Gilles, I'm reaching out from your EASY LABS portfolio. I'd like to discuss a project with you.",
          ),
        },
        { label: 'LinkedIn', value: 'in/gil-fanuel', href: 'https://www.linkedin.com/in/gil-fanuel/' },
      ],
    },
  },
}
