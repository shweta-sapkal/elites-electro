import { Link } from 'react-router-dom'
import { ArrowUpRight, FileImage, Plus } from 'lucide-react'
import { dim } from '../data/imageSizes'
import { CLIENT_LOGOS } from '../data/content'

/** Small label on every image. source="profile" = taken from the company profile PDF; otherwise an original illustration. */
export function Tag({ source, children }) {
  const label = children || (source === 'profile' ? 'Company profile' : 'Illustrative')
  return <span className="pointer-events-none absolute right-3 top-3 z-10 bg-charcoal/75 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-silver/85 backdrop-blur">{label}</span>
}

/**
 * Seamless infinite marquee. The item list is rendered twice and the track moves -50%,
 * so the loop has no jump. Items use margin-right (not gap) so -50% is exactly one set.
 * Pauses on hover (desktop). With reduced motion it becomes a static wrapped list.
 */
export function Marquee({ children, duration = 70, reverse = false, gap = '1.25rem', label }) {
  const items = Array.isArray(children) ? children : [children]
  return (
    <div className="mq" role="region" aria-label={label}>
      <div className={`mq-track ${reverse ? 'rev' : ''}`} style={{ '--dur': `${duration}s`, '--gap': gap }}>
        {items.map((c, i) => (<div className="mq-item" key={`a${i}`}>{c}</div>))}
        {items.map((c, i) => (<div className="mq-item" key={`b${i}`} aria-hidden="true">{c}</div>))}
      </div>
    </div>
  )
}

export function MarqueeServiceCard({ s, i }) {
  return (
    <Link to={`/services/#${s.id}`} tabIndex={undefined} className="theme-dark group card-lift hairline relative block h-[26rem] w-[74vw] max-w-[21rem] overflow-hidden bg-graphite sm:h-[28rem] sm:w-[21rem]">
      <div className="zoom-img absolute inset-0"><img src={s.img} alt="" loading="lazy" {...dim(s.img)} className="opacity-90" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/0" />
      <Tag source={s.source} />
      <div className="relative flex h-full flex-col justify-between p-6">
        <span className="font-hero text-5xl font-extrabold text-white/20 transition-colors group-hover:text-fire/70">{String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3 className="text-2xl font-bold leading-tight">{s.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-silver/75">{s.short}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors group-hover:text-ember">Details <ArrowUpRight size={15} aria-hidden="true" /></span>
        </div>
      </div>
    </Link>
  )
}

/** Clearly-marked slot for company-supplied material. */
export function Placeholder({ children, className = '', icon: Icon = FileImage }) {
  return (
    <div className={`grid place-items-center border border-dashed border-white/25 bg-white/[0.02] p-6 text-center text-sm text-silver/60 ${className}`}>
      <div><Icon className="mx-auto mb-3 text-ember/80" size={28} aria-hidden="true" /><p className="font-semibold uppercase tracking-[0.14em] text-[0.7rem] text-ember/90">Placeholder</p><p className="mt-2 max-w-xs">{children}</p></div>
    </div>
  )
}

export function Faq({ items }) {
  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((f) => (
        <details key={f.q} className="faq group py-1">
          <summary className="flex items-center justify-between gap-6 py-5 text-left font-heading text-lg font-semibold sm:text-xl">
            {f.q}<Plus className="faq-plus shrink-0 text-ember" size={22} aria-hidden="true" />
          </summary>
          <p className="max-w-3xl pb-6 text-[0.95rem] leading-relaxed text-silver/75">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Template for future verified case studies. Every field is a placeholder; nothing here is a real project. */
export function CaseStudyTemplate() {
  const rows = [['Project name', '[To be supplied by the company]'], ['Client', '[To be supplied — only with the client’s permission]'], ['Industry', '[e.g. one of the eight sectors]'], ['Location', '[City, state]'], ['Scope of engineering', '[Systems designed / services provided]'], ['Outcome', '[Verified outcome only]']]
  return (
    <article className="hairline grid overflow-hidden bg-graphite lg:grid-cols-2" aria-label="Case study template (placeholder)">
      <Placeholder className="min-h-72 border-0 border-b lg:border-b-0 lg:border-r">Real project photograph — to be added with the company’s verified project details</Placeholder>
      <div className="p-8 sm:p-10">
        <p className="eyebrow">Case study template</p>
        <h3 className="mt-4 text-2xl font-bold">Project title goes here</h3>
        <dl className="mt-6 m-0 divide-y divide-white/10 text-sm">
          {rows.map(([k, v]) => (<div key={k} className="grid grid-cols-3 gap-4 py-3"><dt className="text-silver/55">{k}</dt><dd className="col-span-2 m-0 text-silver/85">{v}</dd></div>))}
        </dl>
        <p className="mt-6 text-xs text-fire">Template only — this is not a completed project of the company.</p>
      </div>
    </article>
  )
}

/**
 * "Trusted by industry leaders": each logo is an individual crop from the company profile.
 * Uses the same seamless Marquee. Logos are not links, so the aria-hidden duplicate set holds nothing focusable.
 */
export function LogoWall({ duration = 60, rows = 1 }) {
  const tile = (c) => (
    <div className="logo-tile">
      <img src={c.file} alt={`${c.name} logo`} width={c.w} height={c.h} loading="lazy" decoding="async" />
    </div>
  )
  if (rows === 2) {
    const half = Math.ceil(CLIENT_LOGOS.length / 2)
    return (
      <div className="space-y-4">
        <Marquee duration={duration} gap="1rem" label="Client logos">{CLIENT_LOGOS.slice(0, half).map(tile)}</Marquee>
        <Marquee duration={duration + 8} gap="1rem" reverse label="Client logos, continued">{CLIENT_LOGOS.slice(half).map(tile)}</Marquee>
      </div>
    )
  }
  return <Marquee duration={duration} gap="1rem" label="Client logos">{CLIENT_LOGOS.map(tile)}</Marquee>
}
