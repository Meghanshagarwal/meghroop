import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { insertLead } from '@/lib/leads'
import { escapeHtml, clientIp } from '@/lib/utils'
import { rateLimit } from '@/lib/rate-limit'

export const runtime = 'nodejs'

const MAX_EMAIL = 200
const MAX_NAME = 120
const MAX_PHONE = 30
const MAX_SUMMARY = 1200

export async function POST(req: NextRequest) {
  try {
    const limit = rateLimit(`ai-roi:${clientIp(req)}`, 5, 10 * 60 * 1000)
    if (!limit.ok) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in a bit.' },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
      )
    }

    const body = await req.json()
    const { name, email, phone, summary } = body

    if (body.company_url || body.fax) {
      return NextResponse.json({ success: true })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || typeof email !== 'string' || email.length > MAX_EMAIL || !emailRegex.test(email)) {
      return NextResponse.json({ error: 'A valid email is required' }, { status: 400 })
    }

    const cleanName = (name && String(name).trim().slice(0, MAX_NAME)) || 'Business owner'
    const cleanPhone = (phone && String(phone).trim().slice(0, MAX_PHONE)) || ''
    const cleanSummary = (summary && String(summary).trim().slice(0, MAX_SUMMARY)) || ''

    const message =
      `AI ROI Calculator submission.\n` +
      (cleanPhone ? `Phone/WhatsApp: ${cleanPhone}\n` : '') +
      (cleanSummary ? `\n${cleanSummary}\n` : '')

    try {
      await insertLead({
        name: cleanName,
        email,
        projectType: 'AI ROI Calculator',
        message,
      })
    } catch (err) {
      console.error('[AiRoi] Lead save error:', err)
      return NextResponse.json({ error: 'Could not submit your request. Please try again.' }, { status: 500 })
    }

    const emailUser = process.env.EMAIL_USER
    const emailPass = process.env.EMAIL_PASS
    const notifyEmail = process.env.NOTIFY_EMAIL || emailUser
    if (emailUser && emailPass && notifyEmail) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: { user: emailUser, pass: emailPass },
        })
        const s = {
          name: escapeHtml(cleanName),
          email: escapeHtml(email),
          phone: escapeHtml(cleanPhone),
          summary: escapeHtml(cleanSummary).replace(/\n/g, '<br/>'),
        }
        await transporter.sendMail({
          from: `"MeghRoop AI ROI" <${emailUser}>`,
          to: notifyEmail,
          subject: `New AI ROI Calculator lead — ${cleanName}`,
          html: `<div style="font-family:Arial,sans-serif;background:#080808;color:#e4e4e7;padding:24px">
            <h2 style="color:#fff;margin:0 0 12px">New AI ROI Calculator lead 🤖</h2>
            <p style="margin:0 0 6px"><strong style="color:#a1a1aa">Name:</strong> ${s.name}</p>
            <p style="margin:0 0 6px"><strong style="color:#a1a1aa">Email:</strong> <a href="mailto:${s.email}" style="color:#60a5fa">${s.email}</a></p>
            ${s.phone ? `<p style="margin:0 0 6px"><strong style="color:#a1a1aa">Phone/WhatsApp:</strong> ${s.phone}</p>` : ''}
            ${s.summary ? `<div style="margin:12px 0 16px;padding:12px;background:#111;border-radius:8px;font-size:13px;line-height:1.5">${s.summary}</div>` : ''}
            <a href="${req.nextUrl.origin}/admin/leads" style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600">Manage in Leads CRM →</a>
          </div>`,
        })
      } catch (err) {
        console.error('[AiRoi] Email error:', err)
      }
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[AiRoi] Error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
