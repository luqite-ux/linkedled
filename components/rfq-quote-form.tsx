'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import { QUOTE_EVENT } from '@/lib/quote-bus'
import { trackConversionEvent } from '@/lib/analytics-events'

interface RfqQuoteFormProps {
  formId?: string
  defaultFamily?: string
  sourcePage?: string
}

const FAMILY_OPTIONS = [
  'LED Silicone Neon Flex',
  'Transparent Silicone LED Strips',
  'Flexible Silicone Wall Washers',
  'High-Density COB LED Strips',
  'Flexible Bare LED Strips',
  'Extruded Silicone Linear Profiles',
  'Architectural Linear Luminaires',
  'Outdoor Wall Washers, Inground & Flood',
  'Smart & Static Optoelectronic Glass',
  'Custom OEM Profile / Wavelength',
]

export function RfqQuoteForm({ formId = 'home-rfq', defaultFamily = '', sourcePage }: RfqQuoteFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [family, setFamily] = useState(defaultFamily || FAMILY_OPTIONS[0])
  const [volume, setVolume] = useState('')
  const [message, setMessage] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail
      const incoming = detail?.message?.trim()
      if (incoming) {
        setSuccess(false)
        setError('')
        setMessage((prev) => (prev ? `${incoming}\n\n${prev}` : incoming))
        setFamily('Custom OEM Profile / Wavelength')
      }
    }
    window.addEventListener(QUOTE_EVENT, onPrefill)
    return () => window.removeEventListener(QUOTE_EVENT, onPrefill)
  }, [])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setSubmitting(true)

    const fd = new FormData(e.currentTarget)
    const payload = {
      name,
      email,
      company,
      phone,
      family,
      volume,
      message,
      source_page: sourcePage ?? (typeof window !== 'undefined' ? window.location.pathname : '/'),
      captchaScope: String(fd.get('captchaScope') ?? ''),
      captchaToken: String(fd.get('captchaToken') ?? ''),
      captchaAnswer: String(fd.get('captchaAnswer') ?? ''),
    }

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setError(data.error || 'Submission failed. Please verify the code and try again.')
        setRefreshKey((k) => k + 1)
        return
      }
      trackConversionEvent('generate_lead', {
        form_id: formId,
        family,
        source_page: payload.source_page,
      })
      setSuccess(true)
      setMessage('')
      setRefreshKey((k) => k + 1)
    } catch {
      setError('Network error while submitting inquiry. Please try again.')
      setRefreshKey((k) => k + 1)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8" noValidate>
      {success ? (
        <div role="status" className="mb-6 flex items-start gap-3 rounded-md border border-emerald-500/40 bg-emerald-50 p-4">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Quotation Request Received</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Thank you. Our Kunshan engineering sales team will review your specification and respond within one business day.
            </p>
          </div>
        </div>
      ) : null}

      {error ? (
        <div role="alert" className="mb-6 rounded-md border border-red-500/40 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
            Your Name *
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
            Work Email *
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-company`} className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
            Company Name
          </label>
          <input
            id={`${formId}-company`}
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization"
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
            Phone / Messaging
          </label>
          <input
            id={`${formId}-phone`}
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+Country Phone"
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-family`} className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
            Product Series / Solution
          </label>
          <select
            id={`${formId}-family`}
            value={family}
            onChange={(e) => setFamily(e.target.value)}
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          >
            {FAMILY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${formId}-volume`} className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
            Estimated Quantity / Span
          </label>
          <input
            id={`${formId}-volume`}
            type="text"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            placeholder="e.g., 500 m or 120 m²"
            className="h-11 w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-message`} className="mb-1.5 block text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
            Project Specifications, Dimensions & Wavelength
          </label>
          <textarea
            id={`${formId}-message`}
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Specify target profile, CCT/RGB wavelength, voltage, IP rating, or glass pitch..."
            className="w-full rounded-md border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>

        <div className="sm:col-span-2">
          <InquiryCaptchaField formId={formId} refreshKey={refreshKey} />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:opacity-60"
      >
        <Send className="size-4" aria-hidden="true" />
        {submitting ? 'Submitting RFQ...' : 'Submit Engineering RFQ'}
      </button>
    </form>
  )
}
