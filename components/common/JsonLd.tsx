import { homepageFaqs } from '@/data/homepageFaq'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://meghroop.tech'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: 'MeghRoop',
  alternateName: 'MeghRoop Studio',
  url: SITE_URL,
  // Google's logo guidelines want a real raster image (PNG/JPG, min 112x112),
  // not an .ico. favicon-512.png is a square 512x512 PNG.
  logo: `${SITE_URL}/favicon-512.png`,
  email: 'hello@meghroop.tech',
  telephone: '+91 89495 08264',
  foundingDate: '2026',
  slogan: 'From awareness to automation. From code to customers.',
  description:
    'MeghRoop is a Growth, AI and Software agency. We help businesses grow through performance marketing (Meta Ads, Google Ads, SEO, social media, content), AI agents and automation (n8n, WhatsApp, CRM), custom software and SaaS development, Shopify and WordPress development, and branding and creative. Founded in 2026, based in India, serving clients worldwide.',
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 2 },
  founder: [
    {
      '@type': 'Person',
      name: 'Meghansh',
      jobTitle: 'Co-Founder & AI Engineer',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      url: SITE_URL,
      sameAs: ['https://linkedin.com/company/meghroop'],
    },
    {
      '@type': 'Person',
      name: 'Roop',
      jobTitle: 'Co-Founder & Engineer',
      worksFor: { '@id': `${SITE_URL}/#organization` },
      url: SITE_URL,
      sameAs: ['https://linkedin.com/company/meghroop'],
    },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jhotwara',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '302012',
    addressCountry: 'IN',
  },
  areaServed: 'Worldwide',
  knowsAbout: [
    // Growth & Marketing
    'Performance Marketing',
    'Meta Ads',
    'Google Ads',
    'Search Engine Optimization',
    'Social Media Management',
    'Content Marketing',
    'Lead Generation',
    'Conversion Rate Optimization',
    // AI & Automation
    'AI Agent Development',
    'Agentic AI Systems',
    'AI Automation',
    'n8n Workflow Automation',
    'WhatsApp Automation',
    'CRM Automation',
    'Workflow Automation',
    'MCP Server Development',
    'RAG Systems',
    'AI Integration',
    // Software & Web
    'Custom Software Development',
    'SaaS Development',
    'Web Application Development',
    'Mobile App Development',
    'API Development',
    'Next.js Development',
    'React Development',
    'Shopify Development',
    'Headless Commerce',
    'WordPress Development',
    // Brand & Creative
    'Branding',
    'Brand Identity Design',
    'Video Editing',
    'Motion Graphics',
    // Discovery
    'Generative Engine Optimization',
    'AI Search Optimization',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'MeghRoop Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Growth & Performance Marketing',
          url: `${SITE_URL}/growth-marketing`,
          serviceType: 'Performance Marketing',
          description:
            'Meta Ads, Google Ads, SEO, social media management, content creation, and lead-generation funnels engineered for qualified leads and measurable revenue.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Agents & Automation',
          url: `${SITE_URL}/ai-automation`,
          serviceType: 'AI Automation',
          description:
            'Custom AI agents, n8n workflow automation, WhatsApp and CRM automation, and lead-generation systems that run repetitive work 24/7 without a human in the loop.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Software Development',
          url: `${SITE_URL}/software-development`,
          serviceType: 'Custom Software Development',
          description:
            'Custom software, web apps, mobile apps, dashboards, APIs, and SaaS products — engineered end to end with React, Next.js, Node.js, and TypeScript.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Shopify Development',
          url: `${SITE_URL}/shopify-development`,
          serviceType: 'Shopify Development',
          description:
            'Custom Shopify storefronts, headless commerce, Shopify apps, performance optimization, and commerce automation built to load fast and convert.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'WordPress Development',
          url: `${SITE_URL}/wordpress-development`,
          serviceType: 'WordPress Development',
          description:
            'Custom WordPress websites, headless WordPress, custom themes and blocks, and deep performance optimization — fast, clean, and easy to manage.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Branding & Creative',
          url: `${SITE_URL}/branding-creative`,
          serviceType: 'Branding',
          description:
            'Brand identity, social media design, video editing, motion graphics, and creative direction that make a brand people remember.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'GEO & AI Search Optimization',
          url: `${SITE_URL}/growth-marketing`,
          serviceType: 'Generative Engine Optimization',
          description:
            'Generative Engine Optimization to help brands appear inside AI-generated answers from ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews.',
        },
      },
    ],
  },
  sameAs: [
    'https://linkedin.com/company/meghroop',
    'https://www.instagram.com/meghroop.tech',
    'https://www.facebook.com/meghroop.tech',
    'https://x.com/meghroop_tech',
    'https://www.youtube.com/channel/UCcmaDrZZMKlKu-ZJCxpPVjQ',
  ],
  // NOTE: self-serving aggregateRating / review on the Organization is against
  // Google's review-snippet policy (can trigger a manual action), so it is
  // intentionally omitted here. Surface reviews via third-party platforms.
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: 'MeghRoop',
  image: `${SITE_URL}/og-image.png`,
  url: SITE_URL,
  telephone: '+91 89495 08264',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jhotwara',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '302012',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 26.9124,
    longitude: 75.7873,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: '09:00',
    closes: '21:00',
  },
  sameAs: [
    'https://linkedin.com/company/meghroop',
    'https://www.instagram.com/meghroop.tech',
    'https://www.facebook.com/meghroop.tech',
    'https://x.com/meghroop_tech',
    'https://www.youtube.com/channel/UCcmaDrZZMKlKu-ZJCxpPVjQ',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'MeghRoop',
  description:
    'Creative engineering and AI studio. AI agents, autonomous workflows, MCP servers, and modern web experiences.',
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-US',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homepageFaqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}

// BreadcrumbList — render on nested pages (case studies, articles) so search
// engines can show breadcrumb trails in the SERP. Pass the trail in order.
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

// FAQPage schema is only valid on a page where the FAQ content is actually
// visible. Render this on the homepage (which has the matching <FAQ /> section)
// — NOT globally — to stay within Google's structured-data guidelines.
export function FaqJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  )
}
