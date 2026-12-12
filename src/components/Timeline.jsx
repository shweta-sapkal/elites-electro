import { PROCESS } from '../data/content'
import { Tag } from './blocks'
import { dim } from '../data/imageSizes'

/** Eight-step engineering timeline. Line + steps animated by initReveals (data-timeline).
 *  detailed = also show Input / Activity / Output and the stage visual. */
export default function Timeline({ detailed = false }) {
  return (
    <ol data-timeline className="relative m-0 list-none p-0">
      <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-px bg-white/10 lg:left-1/2">
        <div data-tl-line className="tl-line absolute inset-0 bg-gradient-to-b from-fire to-ember" />
      </div>
      {PROCESS.map((p, i) => {
        const left = i % 2 === 0
        return (
          <li key={p.n} data-tl-step data-side={left ? 'left' : 'right'} className="relative pb-12 pl-16 last:pb-0 lg:grid lg:grid-cols-2 lg:pl-0">
            <span data-tl-dot className="absolute left-5 top-6 z-10 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-fire bg-charcoal font-heading text-sm font-bold text-ember lg:left-1/2">{p.n}</span>
            <div data-tl-body className={`hairline bg-graphite shadow-[0_24px_50px_-32px_rgb(11_31_63/0.45)] relative overflow-hidden lg:w-[calc(100%-3.5rem)] lg:max-w-[30rem] ${left ? 'lg:col-start-1 lg:mr-14 lg:justify-self-end' : 'lg:col-start-2 lg:ml-14'}`}>
              {detailed && p.img && (
                <div className="relative aspect-[16/7] overflow-hidden"><img src={p.img} alt="" loading="lazy" {...dim(p.img)} className="h-full w-full object-cover" /><Tag source={p.source} /></div>
              )}
              <div className="p-7">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/75">{p.text}</p>
                {detailed && (
                  <dl className="mt-5 m-0 grid gap-px bg-white/10 text-xs sm:grid-cols-3">
                    {[['Input', p.input], ['Activity', p.activity], ['Output', p.output]].map(([k, v]) => (
                      <div key={k} className="bg-charcoal p-3"><dt className="font-semibold uppercase tracking-[0.16em] text-ember">{k}</dt><dd className="m-0 mt-1.5 leading-relaxed text-silver/80">{v}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
