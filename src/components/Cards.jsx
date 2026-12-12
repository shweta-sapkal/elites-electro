import * as Icons from 'lucide-react'
import { Tag } from './blocks'
import { dim } from '../data/imageSizes'

/** Photo band on top, content below. Photos come from the company profile (page 3). */
export function IndustryCard({ d, i, detailed = false, className = '' }) {
  const Icon = Icons[d.icon] || Icons.Building2
  return (
    <article className={`group card-lift hairline flex flex-col overflow-hidden bg-graphite ${className}`}>
      <div className="zoom-img relative aspect-[7/3] bg-charcoal">
        <img src={d.img} alt={`${d.title} — company profile photograph`} loading="lazy" {...dim(d.img)} />
        <Tag source={d.source} />
      </div>
      <div className="relative flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between">
          <span className="-mt-14 grid h-12 w-12 place-items-center rounded-full border-4 border-[var(--color-graphite)] bg-[#0b1f3f] text-white shadow-lg"><Icon size={20} aria-hidden="true" /></span>
          <span className="font-heading text-sm tracking-[0.2em] text-silver/50">{String(i + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="mt-3 text-xl font-bold leading-snug">{d.title}</h3>
        <span className="mt-3 block h-0.5 w-8 bg-fire transition-all group-hover:w-16" aria-hidden="true" />
        {detailed ? (
          <>
            <p className="eyebrow mt-5 mb-2" style={{ fontSize: '.65rem' }}>Fire safety challenge</p>
            <p className="text-sm leading-relaxed text-silver/85">{d.challenge}</p>
            <p className="eyebrow mt-5 mb-2" style={{ fontSize: '.65rem' }}>Relevant systems</p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {d.systems.map((s) => (<li key={s} className="border border-white/20 bg-charcoal px-2.5 py-1 text-xs text-silver">{s}</li>))}
            </ul>
          </>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-silver/80">{d.challenge}</p>
        )}
      </div>
    </article>
  )
}

export function StandardCard({ s, i }) {
  return (
    <article className="card-lift hairline relative bg-graphite p-7">
      <div className="flex items-start justify-between">
        <h3 className="font-hero text-3xl font-bold text-warm">{s.code}</h3>
        <span className="font-heading text-xs tracking-[0.2em] text-silver/40">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <p className="mt-2 text-sm font-semibold text-ember">{s.name}</p>
      <p className="mt-4 text-sm leading-relaxed text-silver/80">{s.text}</p>
      {import.meta.env.DEV && s.verify && <span className="mt-4 inline-block bg-fire px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white">Company to verify before publishing (dev only)</span>}
    </article>
  )
}
