import Image from 'next/image'
import BrandCarousel from '@/components/BrandCarousel'
import WhyChooseUs from '@/components/WhyChooseUs'
import CityFaq from '@/components/CityFaq'
import NearbyAreas from '@/components/NearbyAreas'
import ServiceAreasMap from '@/components/ServiceAreasMap'
import ReviewsCarousel from '@/components/ReviewsCarousel'
import ReviewsCtas from '@/components/ReviewsCtas'
import JsonLd from '@/components/JsonLd'
import LocalAreaInfo from '@/components/LocalAreaInfo'
import CityServiceGuide from '@/components/CityServiceGuide'
import { serviceSchema } from '@/lib/schema'
import HeroMapBackground from '@/components/HeroMapBackground'
import HeroCtaButtons from '@/components/HeroCtaButtons'
import HeroTrustBadges from '@/components/HeroTrustBadges'
import HeroQuoteSection from '@/components/HeroQuoteSection'
import HeroPostcodes from '@/components/HeroPostcodes'
import HeroBadge from '@/components/HeroBadge'
import { buildMetadata } from '@/lib/seo'

const _serviceSchema = serviceSchema({
  slug: 'mobile-tyre-fitting-ashton-under-lyne',
  name: 'Mobile Tyre Fitting in Ashton-under-Lyne',
  serviceType: 'Mobile Tyre Fitting',
  areaServed: { '@type': 'City', name: 'Ashton-under-Lyne' },
})

export const metadata = buildMetadata({
  title: 'Mobile Tyre Fitting Ashton-under-Lyne | 24/7 Puncture Repair',
  description:
    'Flat tyre or puncture in Ashton-under-Lyne? 24/7 mobile tyre fitting & repair at home, work or roadside — usually with you in 20–30 mins. Call 07759 708 646.',
  path: '/mobile-tyre-fitting-ashton-under-lyne',
})

function FeatureItem({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <li className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border-l-4 border-[#b70011]">
      <div className="w-10 h-10 bg-[#b70011]/10 rounded-lg flex items-center justify-center shrink-0">
        <span aria-hidden="true" data-nosnippet className="material-symbols-outlined text-[#b70011] font-bold">{icon}</span>
      </div>
      <div>
        <span className="font-bold text-[#0f172a] block">{title}</span>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
    </li>
  )
}

export default function AshtonUnderLynePage() {
  return (
    <div className="bg-[#fcf9f8] text-[#1c1b1b] font-body-md">
      <JsonLd data={_serviceSchema} />
      <main>

        {/* ── 1. HERO */}
        <section className="relative lg:min-h-[600px] flex items-center justify-center lg:justify-start text-center lg:text-left px-4 sm:px-8 lg:px-16 overflow-hidden">
          <HeroMapBackground />

          <div className="relative z-10 w-full max-w-2xl mx-auto lg:mx-0 py-10 sm:py-14 lg:py-20 [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_2px_12px_rgba(0,0,0,0.7)] lg:[text-shadow:none]">
            <div>
              <HeroBadge>24/7 Emergency Mobile Tyre Service</HeroBadge>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white mb-3 sm:mb-4 leading-[1.1] font-black text-balance" style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.02em' }}>
              24/7 Mobile Tyre Fitting Ashton-under-Lyne
            </h1>
            <p className="text-white/95 lg:text-white/80 text-base leading-relaxed mb-5 sm:mb-6">
              Emergency tyre replacement, mobile puncture repair and roadside tyre assistance in Ashton-under-Lyne. We reach you in 20–30 minutes.
            </p>

            <HeroPostcodes slug="ashton-under-lyne" />
            <HeroCtaButtons />
            <HeroTrustBadges className="mt-5 sm:mt-6" />

          </div>
        </section>

        <HeroQuoteSection area="Ashton-under-Lyne" />

        {/* ── 2. REVIEWS */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-3 block">Google Reviews</span>
              <h2 className="text-2xl sm:text-[32px] font-bold text-[#0f172a] mb-4" style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.01em' }}>What Our Customers Say</h2>
              <a href="https://g.page/r/CXV5aVUj79tOEBM/review" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-white border border-slate-200 shadow-sm rounded-full px-5 py-2.5">
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-label="Google">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <div className="flex text-yellow-400 gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span aria-hidden="true" data-nosnippet key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <span className="text-sm font-bold text-[#0f172a]">5 / 5</span>
                <span className="text-xs text-slate-400 font-medium hidden sm:inline">Based on Google Reviews</span>
              </a>
            </div>
            <ReviewsCarousel />
            <ReviewsCtas />
          </div>
        </section>

        {/* ── 3. SERVICES */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-16">
              <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-2 block">What We Do</span>
              <h2 className="text-2xl sm:text-[32px] font-bold text-slate-900 mb-3 leading-tight" style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.01em' }}>
                24/7 Mobile Tyre Fitting &amp; Emergency Tyre Repair In Ashton-under-Lyne
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-base">
                Mobile tyre fitting, emergency tyre replacement and puncture repair across Ashton-under-Lyne. We come to your home, workplace or roadside location 24/7 with fast response times and professional service.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Emergency%20Tyre%20Fitting%20one%20Stop-airanko-gsjvsGamoet8drKwCMHYr6LH5Ni6ZI.webp', title: 'Mobile Tyre Fitting Ashton-under-Lyne', desc: 'Mobile tyre fitting at your home, workplace or roadside location anywhere in Ashton-under-Lyne. Fast response with premium and budget tyre options available.', badge: 'FAST RESPONSE',
                  href: '/mobile-tyre-fitting' },
                { img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home%20Tyre%20Fitting%20One%20Stop-airanko-kPAsyn08SjxXwLwCVhxre5zM9jWBTs.webp', title: 'Home Tyre Fitting', desc: 'Same day tyre fitting at your home across Ashton-under-Lyne, without the hassle of visiting a garage.', badge: 'AT YOUR DOOR',
                  href: '/home-tyre-fitting' },
                { img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Puncture%20Repair%20One%20Stop-airanko-sfmhLvDbSYmhoMprTVOHCcIWEgJvHf.webp', title: 'Mobile Tyre Repair', desc: 'Professional mobile puncture repair across Ashton-under-Lyne, carried out on-site where safe and suitable.', badge: 'CERTIFIED REPAIR',
                  href: '/mobile-tyre-repair' },
                { img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/One%20Stop%20Jumpstart%20image-airanko-cXmOrXcdtaIBMNQOMCIOiPj1C290RG.webp', title: 'Jump Start', desc: 'Flat battery as well as a flat tyre? Our mobile jump start service gets you back on the road in minutes, available 24/7 across Ashton-under-Lyne.', badge: '24/7 SERVICE',
                  href: '/jump-start' },
                { img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tyre%20pressure%20monitor-airanko-sjz7PL2Pv4N9jlPWtz5Wa1q8XO0FgP.webp', title: 'TPMS Reset', desc: 'Tyre pressure monitoring system reset and sensor checks across Ashton-under-Lyne after every fitting or repair.', badge: 'ALL VEHICLES',
                  href: '/tpms-reset' },
                { img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Locking%20nut%20removal-airanko%20%281%29-ONBmqaZHMozU0jjrxbPe5J7C4zRQkS.webp', title: 'Locking Nut Removal', desc: 'Specialist, damage-free locking wheel nut removal across Ashton-under-Lyne using professional tools.', badge: 'DAMAGE FREE',
                  href: '/locking-nut-removal' },
                {
                  img: '/images/professional-mobile-tyre-fitting.webp',
                  title: 'Roadside Assistance',
                  desc: 'Emergency roadside support for tyre and vehicle problems across Ashton-under-Lyne, wherever you get stranded.',
                  badge: '24/7 SUPPORT',
                  href: '/roadside-assistance',
                },
              ].map((card) => (
                <a key={card.title} href={card.href} className="service-card group bg-white rounded-2xl shadow-sm overflow-hidden border-b-4 border-[#b70011]">
                  <div className="relative h-44 sm:h-52 overflow-hidden">
                    <Image
                      src={card.img}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className="absolute top-3 left-3 text-xs font-bold text-white bg-[#b70011] px-3 py-1 rounded-full">{card.badge}</span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="text-base sm:text-lg font-semibold mb-2 text-[#0f172a]" style={{ fontFamily: 'var(--font-work-sans)' }}>{card.title}</h3>
                    <p className="text-slate-600 text-base leading-relaxed mb-3">{card.desc}</p>
                    <span className="service-card-btn">
                      View Service
                      <span aria-hidden="true" data-nosnippet className="service-card-arrow material-symbols-outlined text-[18px]">arrow_forward</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-10 sm:mt-12 bg-[#0f172a] rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-5 shadow-2xl text-center sm:text-left">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">Need Immediate Assistance?</h3>
                <p className="text-slate-400 text-base">Speak directly to a technician for an instant quote and arrival time.</p>
              </div>
              <a href="tel:+447759708646" className="cta-btn cta-call bg-[#dc2626] text-white font-black px-8 py-4 rounded-xl text-xl sm:text-2xl hover:scale-105 transition-transform shadow-lg shadow-red-900/20 whitespace-nowrap" style={{ fontFamily: 'var(--font-work-sans)' }}>
                07759 708 646
              </a>
            </div>
          </div>
        </section>

        {/* ── 4. EXPERT SECTION */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="w-full lg:w-1/2 relative pb-8 sm:pb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="relative z-10 rounded-2xl sm:rounded-3xl shadow-2xl border-4 sm:border-8 border-slate-50 w-full object-cover" src="/images/tyres-fitting-anywhere.webp" alt="One Stop Mobile Tyres 24/7 van beside a black SUV with its front wheel removed, mobile tyre fitting in Ashton-under-Lyne" width={800} height={600} loading="lazy" decoding="async" />
              <div className="absolute bottom-2 right-2 sm:-bottom-2 sm:-right-2 bg-white p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-2xl z-20 max-w-[165px] sm:max-w-[195px] border border-slate-100">
                <div className="flex text-yellow-400 gap-0.5 mb-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span aria-hidden="true" data-nosnippet key={i} className="material-symbols-outlined" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <div className="text-[#0f172a] font-black text-2xl sm:text-3xl leading-none mb-1">5.0 / 5.0</div>
                <div className="text-slate-500 text-[11px] font-semibold uppercase tracking-wide">Google Rating</div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-3 block">What You Can Expect</span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-5 sm:mb-8 leading-tight font-bold" style={{ fontFamily: 'var(--font-work-sans)' }}>
                Expert Mobile Tyre Fitting Service Across Ashton-under-Lyne
              </h2>
              <p className="text-slate-600 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
                One Stop Mobile Tyres 24/7 provides day-and-night mobile tyre fitting in Ashton-under-Lyne, helping drivers get back on the road quickly when they experience a puncture, tyre blowout or damaged tyre.
                Our mobile tyre experts come directly to your home, workplace or roadside location anywhere in Ashton-under-Lyne and surrounding areas.
                We supply and fit premium and budget tyres, carry out mobile puncture repairs where safe and suitable, and provide emergency tyre replacement services throughout Ashton-under-Lyne.
                If you&apos;re searching for mobile tyre fitting near me in Ashton-under-Lyne, our fast response team is available day and night.
              </p>
              <ul className="space-y-4 sm:space-y-5 text-left">
                <FeatureItem icon="bolt" title="24/7 Mobile Tyre Fitting" desc="Tyres fitted at your home, workplace or roadside location." />
                <FeatureItem icon="engineering" title="Emergency Tyre Replacement" desc="Fast replacement of damaged or unsafe tyres across Greater Manchester." />
                <FeatureItem icon="sell" title="Mobile Puncture Repair" desc="Professional puncture repairs where safe and suitable." />
              </ul>
            </div>
          </div>
        </section>

        {/* ── 5. WHY CHOOSE US */}
        <CityServiceGuide
          eyebrow="Ashton-under-Lyne Mobile Tyre Services"
          heading="Mobile Tyre Fitting, Puncture Repair and Replacement in Ashton-under-Lyne"
          intro="Our base at Alliance Mill in Oldham is only a few miles from Ashton, so Ashton-under-Lyne and the OL6 and OL7 postcodes are among the quickest areas for us to reach. Here is what we can do once our mobile tyre fitter is with you."
          sections={[
            {
              title: 'Ashton Moss, Snipe and M60 Junction 23',
              body: 'The retail parks at Ashton Moss and Snipe sit right next to M60 Junction 23, and their car parks are a safe place for us to change a tyre. If you pick up a puncture on the motorway, come off at Junction 23 if you can do so safely and park up there, and we will come to you.',
              link: { href: '/motorway-tyre-replacement', label: 'Motorway tyre replacement' },
            },
            {
              title: 'Town centre, market and hospital car parks',
              body: 'We fit tyres around Ashton Market, near the Metrolink stop, off Stamford Street and in car parks around Tameside General Hospital, including for staff finishing a late or night shift. Tell us which car park and level you are on so the fitter can find you quickly.',
            },
            {
              title: 'Emergency and mobile tyre replacement in Ashton',
              body: 'A blowout or sidewall damage cannot be repaired. We bring a new tyre in your size, with budget, mid-range and premium options, and fit and balance it where your car is parked. Send your registration and we will confirm the tyre and price before we set off.',
              link: { href: '/emergency-mobile-tyre-fitting', label: 'Emergency tyre fitting' },
            },
            {
              title: 'Mobile puncture repair in Ashton',
              body: 'A nail or screw in the central part of the tread can often be repaired to BS AU 159, which costs much less than a new tyre. We check the inside of the tyre first, and if a repair is not safe we explain why.',
              link: { href: '/mobile-tyre-repair', label: 'Mobile tyre repair' },
            },
            {
              title: 'Home fitting on Ashton estates and terraces',
              body: 'From driveways towards Hurst and Hartshead to terraced streets close to the town centre, we fit tyres at home so you do not have to drive on a damaged tyre. Kerbside is fine as long as there is space to work safely beside the wheel.',
              link: { href: '/home-tyre-fitting', label: 'Home tyre fitting' },
            },
            {
              title: 'Locking nuts, TPMS and flat batteries',
              body: 'We can remove locking wheel nuts without the key, reset TPMS warning lights after a tyre change and jump start a flat battery, 24 hours a day across Ashton and the rest of Tameside.',
              link: { href: '/locking-nut-removal', label: 'Locking wheel nut removal' },
            },
          ]}
        />

        <WhyChooseUs city="Ashton-under-Lyne" image="/images/tyre-fitting-in-emergency.webp" />

        {/* ── 6. BRAND CAROUSEL */}
        <BrandCarousel />

        {/* ── NEARBY AREAS ───────────────────────────────────── */}
        <NearbyAreas currentSlug="ashton-under-lyne" />

        {/* ── SERVICE AREAS MAP ──────────────────────────────── */}
        <ServiceAreasMap />

        {/* ── LOCAL AREA DETAILS ─────────────────────────────── */}
        <LocalAreaInfo currentSlug="ashton-under-lyne" />

        {/* ── 7. FAQ */}
        <CityFaq
          canonical="https://onestoptyres247.co.uk/mobile-tyre-fitting-ashton-under-lyne" city="Ashton-under-Lyne" faqs={[
          { q: 'How fast can you reach Ashton-under-Lyne town centre?', a: 'Typically, our nearest technician can be with you in Ashton-under-Lyne town centre within 20-30 minutes, depending on traffic on the A635 and Manchester Road.' },
          { q: 'Do you cover the M60 near Ashton (Junctions 23-24)?', a: 'Yes. Our vehicles carry high-intensity safety lighting to carry out safe roadside tyre changes near the M60 Ashton junctions, including the Hooley Hill and Denton interchange.' },
          { q: 'Do you cover Stalybridge, Dukinfield and Audenshaw as well?', a: 'Yes, we cover the whole of Ashton-under-Lyne and the surrounding Tameside towns including Stalybridge, Dukinfield, Audenshaw and Mossley, with 24/7 availability.' },
          { q: 'How much does mobile tyre fitting cost in Ashton-under-Lyne?', a: 'The price depends on your tyre size, the brand you choose and whether the tyre can be repaired. Send us your registration or tyre size and we will confirm the full price before we book the job.' },
          { q: 'How long does mobile tyre fitting take?', a: 'Once the fitter arrives, a single tyre usually takes well under an hour to repair or replace, including balancing. A missing locking wheel nut key or seized nuts can add time.' },
          { q: 'Can you replace my tyre in the Ashton Moss or Snipe retail park car park?', a: 'Yes. Retail park car parks are a safe place for us to work. Tell us which car park and roughly where you are parked, and our fitter will come to you.' },
          { q: 'Do you fit van, run-flat and electric car tyres in Ashton?', a: 'Yes. Let us know the tyre size printed on the sidewall when you call so we can bring the right van, run-flat or EV tyre.' },
          { q: 'Can you fit tyres near Ashton Market or the town centre?', a: 'Absolutely. We regularly attend Ashton town centre, including car parks near the Metrolink terminus, Ashton Market and Cavendish Street, fitting tyres wherever it is safe to park.' },
        ]} />

        {/* ── 8. FINAL CTA */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-[#f0edec] relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-h2 text-xl sm:text-2xl lg:text-h2 mb-4 sm:mb-5 leading-tight">Need a Tyre Fitted in Ashton-under-Lyne Right Now?</h2>
            <p className="font-body-lg text-base lg:text-lg text-[#5c403c] leading-relaxed mb-6 sm:mb-8">Don&apos;t wait by the roadside. Call our dedicated Ashton-under-Lyne line and get a technician dispatched in minutes.</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center mt-4 sm:mt-6">
              <a className="cta-btn cta-call flex items-center justify-center gap-2 sm:gap-3 bg-[#dc2626] hover:bg-[#b70011] text-white px-6 sm:px-10 py-4 sm:py-5 rounded-lg font-call-to-action text-base transition-all shadow-xl" href="tel:+447759708646">
                <span aria-hidden="true" data-nosnippet className="material-symbols-outlined text-xl sm:text-2xl">phone_in_talk</span>
                07759 708 646
              </a>
              <a className="cta-btn cta-btn-wa flex items-center justify-center gap-2 sm:gap-3 bg-[#1c1b1b] hover:bg-slate-800 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-lg font-call-to-action text-base transition-all shadow-xl" href="https://wa.me/447759708646">
                <span aria-hidden="true" data-nosnippet className="material-symbols-outlined text-[#25D366] text-xl sm:text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>

      </main>
    </div>
  )
}
