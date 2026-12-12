import { useState } from 'react'
import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react'
import { CONTACT, FORM, waLink } from '../config/site'
import { PROJECT_TYPES, SYSTEM_OPTIONS } from '../data/content'

const EMPTY = { name: '', company: '', email: '', phone: '', type: '', location: '', systems: [], message: '', _gotcha: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\-\s\d]{7,18}$/

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!v.type) e.type = 'Please choose a project type.'
  if (v.message.trim().length < 10) e.message = 'Please describe your project in a few words.'
  return e
}

const field = 'w-full border border-white/15 bg-charcoal/60 px-4 py-3.5 text-sm text-warm placeholder:text-silver/40 transition-colors focus:border-ember focus:outline-none'
const label = 'mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-silver/80'

export default function ContactForm({ presetSystem }) {
  const [v, setV] = useState({ ...EMPTY, systems: presetSystem ? [presetSystem] : [] })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | mailto

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))
  const toggleSystem = (s) => setV((p) => ({ ...p, systems: p.systems.includes(s) ? p.systems.filter((x) => x !== s) : [...p.systems, s] }))

  const summary = () =>
    `Name: ${v.name}\nCompany: ${v.company}\nEmail: ${v.email}\nPhone: ${v.phone}\nProject type: ${v.type}\nLocation: ${v.location}\nSystems: ${v.systems.join(', ') || '—'}\n\n${v.message}`

  async function onSubmit(ev) {
    ev.preventDefault()
    if (v._gotcha) return // honeypot: bots fill this hidden field
    const err = validate(v)
    setErrors(err)
    if (Object.keys(err).length) return

    if (!FORM.formspreeId) {
      // No form service configured yet: open the visitor's email app with the enquiry filled in.
      window.location.href = `mailto:${CONTACT.primaryEmail}?subject=${encodeURIComponent('Project enquiry — ' + v.name)}&body=${encodeURIComponent(summary())}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORM.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...v, systems: v.systems.join(', '), _subject: `Website enquiry — ${v.name}` }),
      })
      if (!res.ok) throw new Error('bad response')
      setStatus('success')
      setV(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="panel p-10 text-center" role="status">
        <CheckCircle2 className="mx-auto text-ember" size={44} aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-bold">Thank you — enquiry received</h3>
        <p className="lead mt-3">Our team will review your project details and get back to you.</p>
        <button type="button" className="btn btn-ghost mt-8" onClick={() => setStatus('idle')}>Send another enquiry</button>
      </div>
    )
  }

  const Err = ({ k }) => (errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-xs text-fire">{errors[k]}</p> : null)

  return (
    <form onSubmit={onSubmit} noValidate className="panel space-y-6 p-6 sm:p-10" aria-label="Project enquiry form">
      {/* Honeypot — hidden from people, visible to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={v._gotcha} onChange={set('_gotcha')} name="_gotcha" /></label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>Full name *</label>
          <input id="f-name" className={field} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="f-company" className={label}>Company name</label>
          <input id="f-company" className={field} value={v.company} onChange={set('company')} autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="f-email" className={label}>Email *</label>
          <input id="f-email" type="email" className={field} value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor="f-phone" className={label}>Phone number *</label>
          <input id="f-phone" type="tel" className={field} value={v.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-err' : undefined} />
          <Err k="phone" />
        </div>
        <div>
          <label htmlFor="f-type" className={label}>Project type *</label>
          <select id="f-type" className={field} value={v.type} onChange={set('type')} aria-invalid={!!errors.type} aria-describedby={errors.type ? 'type-err' : undefined}>
            <option value="">Select…</option>
            {PROJECT_TYPES.map((t) => (<option key={t} value={t}>{t}</option>))}
          </select>
          <Err k="type" />
        </div>
        <div>
          <label htmlFor="f-location" className={label}>Project location</label>
          <input id="f-location" className={field} value={v.location} onChange={set('location')} placeholder="City, state" />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Required systems</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {SYSTEM_OPTIONS.map((s) => (
            <label key={s} className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-colors ${v.systems.includes(s) ? 'border-fire bg-fire/10' : 'border-white/12 hover:border-white/30'}`}>
              <input type="checkbox" className="h-4 w-4 accent-[#F04432]" checked={v.systems.includes(s)} onChange={() => toggleSystem(s)} />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="f-msg" className={label}>Project description *</label>
        <textarea id="f-msg" rows={5} className={field} value={v.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} />
        <Err k="message" />
      </div>

      {status === 'error' && (
        <p role="alert" className="flex items-start gap-3 border border-fire/50 bg-fire/10 p-4 text-sm"><TriangleAlert size={18} className="mt-0.5 shrink-0 text-fire" aria-hidden="true" />
          Sorry, your enquiry could not be sent. Please try again, or contact us on WhatsApp or by email below.</p>
      )}
      {status === 'mailto' && (
        <p role="status" className="border border-ember/40 bg-ember/10 p-4 text-sm">Your email app should now open with the enquiry filled in. Please press send there.</p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'} data-magnetic>
          {status === 'sending' ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</> : <>Send enquiry <Send size={16} aria-hidden="true" /></>}
        </button>
        <a className="btn btn-ghost" href={waLink(`Hello, I am ${v.name || 'interested'} — I would like to discuss a fire protection project.`)} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
      </div>
    </form>
  )
}
