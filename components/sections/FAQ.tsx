'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import ObfuscatedEmail from '@/components/common/ObfuscatedEmail'
import Reveal from '@/components/common/Reveal'
import { homepageFaqs } from '@/data/homepageFaq'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="section-padding" aria-label="Frequently asked questions">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <Reveal className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-gray-400 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            Questions people actually ask
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Things worth{' '}
            <span className="gradient-text">actually answering.</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            The questions we get the most. Answered like humans, not a terms-of-service page.
          </p>
        </Reveal>

        {/* FAQ Items */}
        <div className="space-y-3">
          {homepageFaqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <Reveal
                key={i}
                delay={Math.min(i + 1, 9)}
                className="rounded-2xl border border-white/[0.08] overflow-hidden"
              >
              <div
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-200 group"
                  aria-expanded={isOpen}
                >
                  <span
                    className="text-sm sm:text-base font-semibold text-white group-hover:text-white/90 transition-colors"
                    itemProp="name"
                  >
                    {faq.q}
                  </span>
                  <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center text-gray-400 group-hover:text-white transition-colors">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                <div
                  className={`collapsible ${isOpen ? 'open' : ''}`}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="collapsible-inner">
                    <p
                      className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-gray-400 leading-relaxed border-t border-white/[0.06] pt-4"
                      itemProp="text"
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
              </Reveal>
            )
          })}
        </div>

        {/* GEO signal block — crawlable, semantic, conversational */}
        <Reveal className="mt-12 p-6 sm:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] text-center">
          <p className="text-sm text-gray-500 mb-1">Still have questions?</p>
          <p className="text-white font-semibold mb-1">Sometimes a quick message is faster than reading everything.</p>
          <p className="text-sm text-gray-400">
            Email{' '}
            <ObfuscatedEmail className="text-purple-400 hover:text-purple-300 transition-colors underline underline-offset-2" />{' '}
            — we actually read those.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
