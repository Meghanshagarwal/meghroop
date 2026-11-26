'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Bot, CheckCircle2, Clock, Loader2, Sparkles, TrendingUp } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

type Currency = 'INR' | 'USD'
type Status = 'idle' | 'loading' | 'done' | 'error'

const departments = [
  {
    id: 'sales',
    label: 'Sales & Lead Follow-up',
    blueprint: 'WhatsApp + AI Lead Qualifier + CRM Auto-Sync',
    detail: 'Instant lead response in under 30s, qualification over WhatsApp/voice, and automatic CRM deal creation.',
  },
  {
    id: 'support',
    label: 'Customer Support',
    blueprint: '24/7 AI Support Agent + Human Handoff',
    detail: 'Resolves repetitive order, FAQ, and ticket queries automatically with escalation to your team when needed.',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce / Shopify',
    blueprint: 'Cart Recovery + Order Status + Inventory Sync',
    detail: 'Automated WhatsApp cart recovery, COD verification, and real-time order updates synced with Shopify.',
  },
  {
    id: 'realestate',
    label: 'Real Estate & Bookings',
    blueprint: 'Site-Visit Booking Agent + Follow-up Drip',
    detail: 'Qualifies buyer budget/location on WhatsApp, books calendar slots, and sends automated reminders.',
  },
  {
    id: 'ops',
    label: 'Operations & Finance',
    blueprint: 'n8n Invoice Extraction + Tally / Sheet Sync',
    detail: 'Reads PDFs/invoices with AI, updates Google Sheets or Tally/ERP, and flags anomalies automatically.',
  },
] as const

const toolOptions = ['WhatsApp', 'Google Sheets', 'HubSpot / Zoho', 'Shopify', 'Tally / ERP', 'Gmail / Outlook']

export default function AiRoiCalculator() {
  const [currency, setCurrency] = useState<Currency>('INR')
  const [departmentId, setDepartmentId] = useState<string>('sales')
  const [teamSize, setTeamSize] = useState<number>(3)
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(10)
  const [hourlyRate, setHourlyRate] = useState<number>(500)
  const [tools, setTools] = useState<string[]>(['WhatsApp', 'Google Sheets'])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [companyUrl, setCompanyUrl] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const handleCurrencyChange = (next: Currency) => {
    if (next === currency) return
    setCurrency(next)
    setHourlyRate(next === 'INR' ? 500 : 25)
  }

  const toggleTool = (tool: string) => {
    setTools((prev) => (prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]))
  }

  const dept = departments.find((d) => d.id === departmentId) ?? departments[0]

  const metrics = useMemo(() => {
    const automationEfficiency = 0.65
    const weeklyManualHours = teamSize * hoursPerWeek
    const monthlySavedHours = Math.round(weeklyManualHours * 4.33 * automationEfficiency)
    const monthlySavings = Math.round(monthlySavedHours * hourlyRate)
    const annualSavings = monthlySavings * 12
    const estimatedSetupCost = currency === 'INR' ? 45000 : 1200
    const paybackWeeks = monthlySavings > 0 ? Math.max(1, Math.round((estimatedSetupCost / monthlySavings) * 4.33)) : 0

    return { monthlySavedHours, monthlySavings, annualSavings, paybackWeeks }
  }, [teamSize, hoursPerWeek, hourlyRate, currency])

  const formatMoney = (val: number) =>
    new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(val)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setError('')

    const summary = [
      `Department: ${dept.label}`,
      `Recommended Blueprint: ${dept.blueprint}`,
      `Team Size: ${teamSize} | Manual Hours/Person/Week: ${hoursPerWeek}h | Rate: ${formatMoney(hourlyRate)}/hr`,
      `Tools: ${tools.length ? tools.join(', ') : 'None selected'}`,
      `Estimated Savings: ${metrics.monthlySavedHours} hrs/mo (${formatMoney(metrics.monthlySavings)}/mo | ${formatMoney(metrics.annualSavings)}/yr)`,
      `Estimated Payback: ~${metrics.paybackWeeks} weeks`,
    ].join('\n')

    try {
      const res = await fetch('/api/ai-roi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, summary, company_url: companyUrl }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }
      trackEvent('generate_lead', 'Lead', { label: 'ai_roi_calculator' })
      setStatus('done')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed.')
      setStatus('error')
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      {/* Left: Inputs */}
      <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0d0d0d] p-6 sm:p-8 space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-bold text-white">1. Your current workflow</h2>
          <div className="inline-flex rounded-xl border border-white/[0.08] bg-white/[0.03] p-1 text-xs font-semibold">
            {(['INR', 'USD'] as Currency[]).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => handleCurrencyChange(c)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  currency === c ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
                }`}
              >
                {c === 'INR' ? 'INR (₹)' : 'USD ($)'}
              </button>
            ))}
          </div>
        </div>

        {/* Department */}
        <div>
          <label className="mb-2.5 block text-sm font-medium text-gray-300">Primary area to automate</label>
          <div className="grid gap-2 sm:grid-cols-2">
            {departments.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDepartmentId(d.id)}
                className={`text-left rounded-xl border px-4 py-3 text-sm transition-all ${
                  departmentId === d.id
                    ? 'border-purple-500/60 bg-purple-500/[0.1] text-white'
                    : 'border-white/[0.08] bg-white/[0.02] text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-300 font-medium">Team members doing repetitive tasks</span>
              <span className="text-white font-semibold">{teamSize} {teamSize === 1 ? 'person' : 'people'}</span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-300 font-medium">Manual hours per person / week</span>
              <span className="text-white font-semibold">{hoursPerWeek} hrs/week</span>
            </div>
            <input
              type="range"
              min={2}
              max={40}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-300 font-medium">Average hourly cost</span>
              <span className="text-white font-semibold">{formatMoney(hourlyRate)}/hr</span>
            </div>
            <input
              type="range"
              min={currency === 'INR' ? 150 : 5}
              max={currency === 'INR' ? 3000 : 120}
              step={currency === 'INR' ? 50 : 5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Tools */}
        <div>
          <label className="mb-2.5 block text-sm font-medium text-gray-300">Tools you already use</label>
          <div className="flex flex-wrap gap-2">
            {toolOptions.map((tool) => {
              const active = tools.includes(tool)
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => toggleTool(tool)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-medium transition-all ${
                    active
                      ? 'border-cyan-400/50 bg-cyan-400/[0.1] text-white'
                      : 'border-white/[0.08] bg-white/[0.02] text-gray-400 hover:text-white'
                  }`}
                >
                  {tool}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Right: Results + Lead Capture */}
      <div className="lg:col-span-5 space-y-6">
        <div className="rounded-2xl border border-purple-500/25 bg-gradient-to-b from-purple-500/[0.08] to-[#0d0d0d] p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-purple-300 mb-4">
            <Sparkles size={14} /> Estimated AI ROI
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="rounded-xl border border-white/[0.06] bg-black/30 p-4">
              <div className="text-xs text-gray-400 mb-1 flex items-center gap-1.5">
                <TrendingUp size={13} className="text-emerald-400" /> Annual Savings
              </div>
              <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
                {formatMoney(metrics.annualSavings)}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-black/30 p-4">
              <div className="text-xs text-gray-400 mb-1 flex items-center gap-1.5">
                <Clock size={13} className="text-cyan-400" /> Hours Saved / Mo
              </div>
              <div className="font-heading text-2xl sm:text-3xl font-bold text-white">
                {metrics.monthlySavedHours} hrs
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-300 border-t border-white/[0.08] pt-4 mb-5">
            <span>Monthly savings: <strong className="text-white">{formatMoney(metrics.monthlySavings)}</strong></span>
            <span>Est. payback: <strong className="text-emerald-400">~{metrics.paybackWeeks} weeks</strong></span>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 mb-1">
              <Bot size={14} /> Recommended Workflow
            </div>
            <div className="font-heading font-semibold text-white text-sm mb-1">{dept.blueprint}</div>
            <p className="text-xs text-gray-400 leading-relaxed">{dept.detail}</p>
          </div>
        </div>

        {/* Lead Capture */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d] p-6 sm:p-7">
          {status === 'done' ? (
            <div className="text-center py-4">
              <CheckCircle2 className="mx-auto mb-3 text-emerald-400" size={36} />
              <h3 className="font-heading text-lg font-bold text-white">Blueprint request sent</h3>
              <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                We&apos;ve saved your ROI numbers and workflow stack. Our team will send a tailored n8n/AI implementation plan within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/[0.12] px-4 py-2 text-xs font-semibold text-white hover:bg-white/[0.05]"
              >
                Recalculate
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <input
                type="text"
                name="company_url"
                tabIndex={-1}
                autoComplete="off"
                value={companyUrl}
                onChange={(e) => setCompanyUrl(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-heading text-base font-bold text-white">Get your custom automation blueprint</h3>
                <p className="text-xs text-gray-400 mt-1">
                  We&apos;ll send the exact workflow architecture &amp; fixed-price scope for your tools.
                </p>
              </div>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name *"
                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-purple-500/50 focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email *"
                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-purple-500/50 focus:outline-none"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp / Phone (optional)"
                className="w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-purple-500/50 focus:outline-none"
              />
              {error && <p className="text-xs text-red-400">{error}</p>}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90 transition-colors disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send My Blueprint <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
