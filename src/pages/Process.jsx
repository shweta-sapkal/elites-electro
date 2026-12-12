import Seo from '../components/Seo'
import { CtaBand, PageHero, SectionHeading } from '../components/ui'
import Timeline from '../components/Timeline'
import { asset } from '../config/site'

export default function Process() {
  return (
    <>
      <Seo title="Engineering Process" path="/engineering-process/" description="Our eight-stage fire protection engineering process — from client requirement and site survey to hydraulic calculations, drawings, BOQ and execution support." />
      <PageHero eyebrow="Engineering process" title="Structured. Efficient. Reliable." lead="Our engineering workflow supports accuracy, compliance and timely delivery from concept to commissioning."img={asset('/images/process/site-survey.webp')} opacity="opacity-60" />
      <section className="section blueprint theme-light">
        <div className="wrap">
          <SectionHeading eyebrow="Eight stages" title="How a project moves from requirement to execution." align="center" lead="For every stage: what goes in, what we do, and what comes out." />
          <div className="mt-20"><Timeline detailed /></div>
        </div>
      </section>
      <section className="section theme-dark">
        <div className="wrap grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {['Accurate design', 'Code compliant', 'On-time delivery', 'End-to-end support'].map((t, i) => (
            <div key={t} className="bg-charcoal p-8"><span className="font-heading text-sm tracking-[0.2em] text-fire">{String(i + 1).padStart(2, '0')}</span><p className="font-heading mt-5 text-xl font-bold">{t}</p></div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
