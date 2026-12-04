/* ─── In-depth, city-specific service guide ───────────────────────────────
 * Layout only: every page passes its own heading, intro and sections, written for that
 * place (roads, postcodes, parking, typical call-outs). Do not pass shared boilerplate —
 * near-identical text across location pages is what this section exists to avoid.
 */

export interface CityGuideSection {
  title: string
  body: string
  /** Optional link to the matching service page, e.g. { href: '/mobile-tyre-repair', label: 'Mobile tyre repair' }. */
  link?: { href: string; label: string }
}

interface CityServiceGuideProps {
  eyebrow: string
  heading: string
  intro: string
  sections: CityGuideSection[]
}

export default function CityServiceGuide({ eyebrow, heading, intro, sections }: CityServiceGuideProps) {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-3 block">{eyebrow}</span>
          <h2
            className="text-2xl sm:text-4xl text-[#0f172a] mb-5 leading-tight font-bold"
            style={{ fontFamily: 'var(--font-work-sans)' }}
          >
            {heading}
          </h2>
          <p className="text-slate-600 leading-relaxed text-base sm:text-lg max-w-3xl mx-auto">{intro}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {sections.map((s) => (
            <div key={s.title} className="bg-slate-50 rounded-2xl p-6 sm:p-7 border-l-4 border-[#b70011]">
              <h3
                className="text-lg sm:text-xl font-bold text-[#0f172a] mb-3"
                style={{ fontFamily: 'var(--font-work-sans)' }}
              >
                {s.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-base">{s.body}</p>
              {s.link && (
                <a href={s.link.href} className="inline-block mt-3 text-[#b70011] font-bold text-sm hover:underline">
                  {s.link.label} →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
