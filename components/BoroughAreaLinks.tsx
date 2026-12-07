import { BOROUGHS } from '@/lib/locations'

interface BoroughAreaLinksProps {
  /** Borough slug from lib/locations.ts, e.g. "oldham". */
  borough: string
}

/** Crawlable links from a borough hub page to every area page in that borough. */
export default function BoroughAreaLinks({ borough }: BoroughAreaLinksProps) {
  const b = BOROUGHS.find((x) => x.slug === borough)
  if (!b || b.towns.length === 0) return null
  const towns = [...b.towns].sort((x, y) => x.name.localeCompare(y.name))

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-t border-slate-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-2 block">
            Every {b.name} Neighbourhood
          </span>
          <h2
            className="text-2xl sm:text-[32px] font-bold text-[#0f172a]"
            style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.01em' }}
          >
            Areas We Cover in {b.name}
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            Mobile tyre fitting and puncture repair in all {towns.length} areas of the {b.name} borough. Choose your area for local details.
          </p>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {towns.map((t) => (
            <li key={t.slug}>
              <a
                href={`/mobile-tyre-fitting-${t.slug}`}
                className="block rounded-lg border border-slate-200 px-3 py-2.5 text-sm sm:text-base text-[#0f172a] hover:border-[#b70011] hover:text-[#b70011] transition-colors"
              >
                Mobile tyre fitting {t.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
