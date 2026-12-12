import { useState } from 'react'
import Seo from '../components/Seo'
import { CtaBand, IllustrativeNote, PageHero, SectionHeading, Split } from '../components/ui'
import { CaseStudyTemplate, LogoWall, Tag } from '../components/blocks'
import { CLIENT_LOGOS } from '../data/content'
import { dim } from '../data/imageSizes'
import { asset } from '../config/site'
const CATS = ['All', 'Fire Pump Rooms', 'Fire Protection Systems', 'Industrial Installations', 'Engineering Design', 'BIM & Revit']

// source: 'profile' = visual taken from the company profile PDF; 'illustrative' = original illustration.
const GALLERY = [
  { src: '/images/services/profile-pump-room.webp', label: 'Fire pump room', cat: 'Fire Pump Rooms', source: 'profile' },
  { src: '/images/company/about-riser-pipes.webp', label: 'Riser pipework and gauges', cat: 'Fire Pump Rooms', source: 'profile' },
  { src: '/images/company/hero-sprinkler.webp', label: 'Sprinkler discharge in a warehouse', cat: 'Fire Protection Systems', source: 'profile' },
  { src: '/images/company/why-sprinkler-spray.webp', label: 'Sprinkler discharge below the ceiling', cat: 'Fire Protection Systems', source: 'profile' },
  { src: '/images/services/hvws-mvws.webp', label: 'Water spray system', cat: 'Fire Protection Systems', source: 'illustrative' },
  { src: '/images/services/profile-sprinkler-hall.webp', label: 'Sprinklers in an industrial hall', cat: 'Industrial Installations', source: 'profile' },
  { src: '/images/services/foam-systems.webp', label: 'Foam system layout', cat: 'Industrial Installations', source: 'illustrative' },
  { src: '/images/company/contact-engineer.webp', label: 'Design review with drawings', cat: 'Engineering Design', source: 'profile' },
  { src: '/images/technology/profile-codes-standards.webp', label: 'Drawings and code reference', cat: 'Engineering Design', source: 'profile' },
  { src: '/images/technology/autocad-illustration.webp', label: 'Drafting sheet', cat: 'Engineering Design', source: 'illustrative' },
  { src: '/images/technology/profile-bim-model.webp', label: '3D coordination model', cat: 'BIM & Revit', source: 'profile' },
  { src: '/images/technology/revit-bim-illustration.webp', label: 'Building model concept', cat: 'BIM & Revit', source: 'illustrative' },
]

function Gallery() {
  const [cat, setCat] = useState('All')
  const items = GALLERY.filter((g) => cat === 'All' || g.cat === cat)
  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
        {CATS.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
            className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${cat === c ? 'border-fire bg-fire text-white' : 'border-white/20 text-silver hover:border-fire hover:text-fire'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <figure key={g.src} className="theme-dark zoom-img relative m-0 aspect-[4/3] overflow-hidden bg-graphite">
<img src={asset(g.src)} alt={`${g.label} — ${g.source === 'profile' ? 'company profile visual' : 'illustrative visual'}`} loading="lazy" {...dim(g.src)} />            <Tag source={g.source} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal to-transparent p-5 text-xs uppercase tracking-[0.16em] text-silver">{g.label} · {g.cat}</figcaption>
          </figure>
        ))}
      </div>
    </>
  )
}

export default function Projects() {
  return (
    <>
      <Seo title="Clients & Projects" path="/clients-projects/" description="Client organisations of Elites Electro Engineers, a visual gallery of fire protection systems, and a template for verified project case studies." />
      <PageHero eyebrow="Clients & projects" title="Trusted by organisations across industries."
       lead="We are proud to be associated with organisations across diverse industries. Their trust inspires us to deliver excellence." 
      img={asset('/images/services/profile-pump-room.webp')} opacity="opacity-60" />

      <section className="section theme-soft overflow-hidden" aria-labelledby="clients-heading">
        <div className="wrap">
          <p className="eyebrow mb-6 justify-center" data-reveal>Representative clients</p>
          <h2 id="clients-heading" data-split className="mx-auto max-w-4xl text-center text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl"><Split text="TRUSTED BY INDUSTRY LEADERS" /></h2>
          <p className="lead mx-auto mt-6 max-w-2xl text-center" data-reveal>Building lasting relationships through quality, safety and reliable engineering solutions.</p>
        </div>
        <div className="mt-14" data-reveal><LogoWall duration={65} rows={2} /></div>
        <div className="wrap mt-14">
          <ul data-stagger className="hairline m-0 grid list-none gap-px bg-white/10 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENT_LOGOS.map((c, i) => (
              <li key={c.name} className="flex min-h-28 flex-col justify-between bg-graphite p-5">
                <span className="font-heading text-xs tracking-[0.2em] text-silver/50">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-heading text-base font-semibold leading-snug">{c.name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-silver/70">Organisations and logos are shown as listed in the company profile. Logo use remains subject to each client’s permission.</p>
        </div>
      </section>

      <section id="gallery" className="section theme-light">
        <div className="wrap">
          <SectionHeading eyebrow="Project gallery" title="Fire protection systems, visualised." lead="Visuals are labelled “Company profile” when taken from the company profile, or “Illustrative” when drawn for this website. None is a photograph of a completed project." />
          <Gallery />
          <IllustrativeNote>No image on this page depicts an actual completed project of the company.</IllustrativeNote>
        </div>
      </section>

      <section className="section theme-dark">
        <div className="wrap">
          <SectionHeading eyebrow="Project case studies" title="Verified case studies will appear here." lead="Each case study will be added only with the company’s verified project name, scope and photographs. The card below is a template, not a project." />
          <div className="mt-14" data-reveal><CaseStudyTemplate /></div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
