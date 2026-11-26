import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/common/WhatsAppButton'
import BreadcrumbJsonLd from '@/components/common/BreadcrumbJsonLd'
import AiRoiCalculator from '@/components/sections/AiRoiCalculator'
import { Bot, Clock, TrendingUp, Workflow } from 'lucide-react'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://meghroop.tech'

export const metadata: Metadata = {
  title: 'AI Automation ROI Calculator — Calculate Savings & Payback',
  description:
    'Calculate how many hours and ₹/$ your business can save with AI agents and n8n workflow automation. Get instant ROI, payback period, and a custom workflow blueprint.',
  keywords: [
    'AI automation ROI calculator',
    'AI automation cost calculator',
    'n8n automation ROI',
    'AI agent savings calculator',
    'workflow automation calculator India',
    'AI ROI tool',
  ],
  alternates: { canonical: `${SITE_URL}/ai-roi-calculator` },
  openGraph: {
    title: 'AI Automation ROI Calculator — Calculate Savings & Payback | MeghRoop',
    description:
      'Estimate monthly & annual savings, hours recovered, and payback period from AI agents and n8n automation.',
    url: `${SITE_URL}/ai-roi-calculator`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Automation ROI Calculator | MeghRoop',
    description:
      'Calculate how much time and money AI agents & n8n workflows can save your team every month.',
  },
}

const highlights = [
  { icon: Clock, title: 'Hours recovered', desc: 'See exact team hours freed from manual follow-ups, data entry, and copy-paste work.' },
  { icon: TrendingUp, title: 'INR & USD savings', desc: 'Switch between ₹ and $ to model real team costs and annual ROI.' },
  { icon: Workflow, title: 'n8n & AI blueprint', desc: 'Get a practical workflow recommendation matched to WhatsApp, CRM, Shopify, or Tally.' },
  { icon: Bot, title: 'Realistic payback', desc: 'Conservative 65% automation assumptions — no inflated vanity numbers.' },
]

const faqs = [
  {
    q: 'How is the AI automation ROI calculated?',
    a: 'We multiply your team’s weekly repetitive hours by 4.33 weeks/month and apply a conservative 65% automation rate, then multiply by your hourly cost to estimate monthly savings, annual savings, and payback period.',
  },
  {
    q: 'How long does it take to build a typical workflow?',
    a: 'A focused single workflow (such as WhatsApp lead qualification or CRM/Tally sync) usually goes live in 2–4 weeks. Larger multi-agent systems take 4–12 weeks.',
  },
  {
    q: 'Is the calculator free to use?',
    a: 'Yes, 100% free. You see your numbers immediately on the page, and you can optionally request a tailored n8n/AI architecture blueprint.',
  },
]

export default function AiRoiCalculatorPage() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'MeghRoop AI Automation ROI Calculator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: `${SITE_URL}/ai-roi-calculator`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    provider: { '@id': `${SITE_URL}/#organization` },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbJsonLd items={[{ name: 'AI ROI Calculator', path: '/ai-roi-calculator' }]} />
      <Navbar />
      <main id="main-content" className="pt-28 sm:pt-32">
        <section className="grid-bg relative overflow-hidden">
          <div className="absolute -top-44 left-1/2 -translate-x-1/2 w-[80vw] h-[45vh] bg-[#c084fc]/[0.08] rounded-full blur-[170px] pointer-events-none" />
          <div className="relative max-w-6xl mx-auto px-6 pb-16 sm:pb-20">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-[13px] text-white/70 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Free interactive tool
              </div>
              <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05] tracking-tight mb-5">
                AI Automation <span className="gradient-text">ROI Calculator</span>
              </h1>
              <p className="text-lg text-white/[0.62] leading-relaxed">
                See how many hours and how much budget AI agents and n8n workflows can save your team every month — before you build anything.
              </p>
            </div>

            <AiRoiCalculator />
          </div>
        </section>

        <section className="border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-white/[0.06] bg-[#0d0d0d] p-6">
                <Icon size={20} className="text-purple-400 mb-3" />
                <h2 className="font-heading font-semibold text-white text-base mb-2">{title}</h2>
                <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-white/[0.06]">
          <div className="max-w-3xl mx-auto px-6 py-16 sm:py-20">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-8">Frequently asked questions</h2>
            <div className="space-y-6">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-white mb-2">{f.q}</h3>
                  <p className="text-sm text-white/[0.6] leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
