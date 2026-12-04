/* ─── Links from a service page to the main location pages ─────────────────
 * Service pages otherwise link to no town pages, so Google gets little signal that a service
 * (e.g. puncture repair) is offered in each town. Anchor text names the service + place.
 */

const HUBS: { name: string; slug: string }[] = [
  { name: 'Oldham', slug: 'oldham' },
  { name: 'Manchester', slug: 'manchester' },
  { name: 'Rochdale', slug: 'rochdale' },
  { name: 'Stockport', slug: 'stockport' },
  { name: 'Bolton', slug: 'bolton' },
  { name: 'Bury', slug: 'bury' },
  { name: 'Salford', slug: 'salford' },
  { name: 'Tameside', slug: 'tameside' },
  { name: 'Trafford', slug: 'trafford' },
  { name: 'Wigan', slug: 'wigan' },
  { name: 'Leeds', slug: 'leeds' },
  { name: 'Sheffield', slug: 'sheffield' },
  { name: 'Liverpool', slug: 'liverpool' },
]

interface ServiceLocationLinksProps {
  /** Service name used in the heading and each link, e.g. "Mobile Tyre Repair". */
  service: string
}

export default function ServiceLocationLinks({ service }: ServiceLocationLinksProps) {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50 border-t border-slate-100">
      <div className="max-w-5xl mx-auto text-center">
        <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-2 block">Near You</span>
        <h2
          className="text-2xl sm:text-[32px] font-bold text-[#0f172a] mb-8"
          style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.01em' }}
        >
          {service} in Your Area
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {HUBS.map((h) => (
            <a
              key={h.slug}
              href={`/mobile-tyre-fitting-${h.slug}`}
              className="inline-flex items-center bg-white hover:bg-[#b70011] hover:text-white text-[#0f172a] font-semibold text-sm px-4 py-2.5 rounded-full border border-slate-200 hover:border-[#b70011] transition-colors"
            >
              {service} {h.name}
            </a>
          ))}
        </div>
        <a href="/service-area" className="inline-block mt-6 text-[#b70011] font-bold text-sm hover:underline">
          See every area we cover
        </a>
      </div>
    </section>
  )
}
