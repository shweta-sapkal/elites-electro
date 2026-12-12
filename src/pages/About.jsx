import { Mountain, Target, UserRound } from 'lucide-react'
import Seo from '../components/Seo'
import { CtaBand, PageHero, SectionHeading } from '../components/ui'
import { Placeholder, Tag } from '../components/blocks'
import { MISSION, PHILOSOPHY, VALUES, VISION, WHY } from '../data/content'
import { CONTACT, asset } from '../config/site'
import { dim } from '../data/imageSizes'

export default function About() {
  return (
    <>
      <Seo title="About Us" path="/about/" description="Elites Electro Engineers Pvt. Ltd. — a specialised fire protection and life safety engineering company delivering design, calculations, drawings and execution support." />
      <PageHero eyebrow="About us" title="Specialised in fire protection engineering." lead="Comprehensive fire protection engineering and life safety solutions for industrial, commercial, residential, healthcare and infrastructure projects."img={asset('/images/company/about-riser-pipes.webp')}/>

      {/* Company story */}
      <section className="section blueprint theme-light">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading eyebrow="Company story" title="Safety, reliability and code compliance." /></div>
          <div className="space-y-6 lg:col-span-7" data-stagger>
            <p className="lead">With a strong focus on safety, reliability and code compliance, we provide end-to-end engineering services including design, calculations, drawings and execution support.</p>
            <p className="lead">Our team of engineers is committed to creating safer environments by delivering practical, innovative and cost-effective fire protection solutions.</p>
            <p className="lead">Designs are prepared with reference to NBC, applicable IS codes, NFPA and FM Global standards.</p>
            <Placeholder className="mt-4 text-left">Company history and founding story — to be supplied by the company</Placeholder>
          </div>
        </div>
      </section>

      {/* Mission & vision as a split */}
      <section className="grid lg:grid-cols-2">
        <article className="relative isolate overflow-hidden bg-graphite p-10 sm:p-16">
          <Target className="text-ember" size={34} aria-hidden="true" />
          <h2 className="mt-6 text-4xl font-bold">Our mission</h2>
          <p className="lead mt-5 max-w-lg">{MISSION}</p>
        </article>
        <article className="relative isolate overflow-hidden theme-dark p-10 sm:p-16">
          <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-fire/20 blur-[100px]" aria-hidden="true" />
          <Mountain className="text-ember" size={34} aria-hidden="true" />
          <h2 className="mt-6 text-4xl font-bold">Our vision</h2>
          <p className="lead mt-5 max-w-lg">{VISION}</p>
        </article>
      </section>

      {/* Values */}
      <section className="section theme-light">
        <div className="wrap">
          <SectionHeading eyebrow="Core values" title="Four values behind every design." />
          <ul data-stagger className="mt-14 m-0 grid list-none gap-px bg-white/10 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <li key={v} className="bg-charcoal p-10"><span className="font-heading text-sm tracking-[0.2em] text-fire">{String(i + 1).padStart(2, '0')}</span><p className="font-hero mt-6 text-3xl font-bold">{v}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Engineering philosophy */}
      <section className="section theme-dark">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Engineering philosophy" title="How we think about every system." />
            <div data-clip className="relative mt-10 hidden aspect-[3/2] overflow-hidden lg:block">
            <img src={asset('/images/company/contact-engineer.webp')} alt="Engineer reviewing fire protection drawings — visual from the company profile" loading="lazy" {...dim('/images/company/contact-engineer.webp')} className="h-full w-full object-cover" /><Tag source="profile" /></div>
          </div>
          <ol data-stagger className="m-0 list-none p-0 lg:col-span-7">
            {PHILOSOPHY.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[4rem_1fr] gap-4 border-t border-white/10 py-8">
                <span className="font-hero text-4xl font-extrabold text-fire/70">{String(i + 1).padStart(2, '0')}</span>
                <div><h3 className="text-2xl font-bold">{p.title}</h3><p className="mt-2 text-silver/70">{p.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Elites */}
      <section className="section blueprint theme-light">
        <div className="wrap">
          <SectionHeading eyebrow="Why Elites" title="What clients can expect." />
          <div data-stagger className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <div key={w.title} className="bg-charcoal p-9"><span className="font-heading text-sm tracking-[0.2em] text-fire">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-5 text-xl font-bold">{w.title}</h3><p className="mt-3 text-sm leading-relaxed text-silver/70">{w.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultant + team */}
      <section className="section theme-dark">
        <div className="wrap">
          <SectionHeading eyebrow="People" title="The engineers behind the designs." />
          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <article className="hairline grid gap-6 bg-graphite p-8 sm:grid-cols-[12rem_1fr] lg:col-span-7" data-reveal>
              <Placeholder icon={UserRound} className="aspect-[4/5] sm:aspect-auto">Consultant portrait — to be added</Placeholder>
              <div>
                <p className="eyebrow">Design consultant</p>
                <p className="font-hero mt-4 text-3xl font-bold">{CONTACT.person.name}</p>
                <p className="mt-1 text-ember">{CONTACT.person.role}</p>
                <p className="mt-5 text-sm text-silver/60">Short biography — to be supplied by the company.</p>
              </div>
            </article>
            <div className="lg:col-span-5" data-reveal>
              <Placeholder className="h-full min-h-64" icon={UserRound}>Team photographs — to be supplied by the company</Placeholder>
            </div>
          </div>
          <p className="mt-6 text-sm text-silver/55">Team photographs and roles will be added when supplied.</p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
