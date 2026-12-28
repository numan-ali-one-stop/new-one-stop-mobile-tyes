import Image from 'next/image'
import BrandCarousel from '@/components/BrandCarousel'
import WhyChooseUs from '@/components/WhyChooseUs'
import CityFaq from '@/components/CityFaq'
import NearbyAreas from '@/components/NearbyAreas'
import ReviewsCarousel from '@/components/ReviewsCarousel'
import ReviewsCtas from '@/components/ReviewsCtas'
import JsonLd from '@/components/JsonLd'
import LocalAreaInfo from '@/components/LocalAreaInfo'
import CityServiceGuide from '@/components/CityServiceGuide'
import { pageServiceSchema, pageOrganizationSchema, pageWebsiteSchema, automotiveBusinessSchema } from '@/lib/schema'
import { buildMetadata } from '@/lib/seo'
import HeroMapBackground from '@/components/HeroMapBackground'
import HeroCtaButtons from '@/components/HeroCtaButtons'
import HeroTrustBadges from '@/components/HeroTrustBadges'
import HeroQuoteSection from '@/components/HeroQuoteSection'
import HeroPostcodes from '@/components/HeroPostcodes'
import HeroBadge from '@/components/HeroBadge'

const _serviceSchema = pageServiceSchema({
  slug: 'mobile-tyre-fitting-sheffield',
  alternateName: '24/7 Mobile Tyre Fitting Sheffield',
  areaServed: 'Sheffield, South Yorkshire',
  description:
    'Need mobile tyre fitting in Sheffield? Get 24/7 tyre fitting, emergency tyre replacement and puncture repair at home, work or roadside, dispatched the same day.',
})

const _organizationSchema = pageOrganizationSchema('mobile-tyre-fitting-sheffield')
const _websiteSchema = pageWebsiteSchema('mobile-tyre-fitting-sheffield')
const _automotiveBusinessSchema = automotiveBusinessSchema({
  slug: 'mobile-tyre-fitting-sheffield',
  image: 'https://onestoptyres247.co.uk/images/tyres-fitting-anywhere.webp',
  addressLocality: 'Sheffield',
})

export const metadata = buildMetadata({
  title: 'Mobile Tyre Fitting Sheffield | 24/7 Tyre Replacement',
  description:
    'Need mobile tyre fitting in Sheffield? Call 07759 708 646. Get 24/7 tyre fitting, emergency tyre replacement and puncture repair at home, work or roadside, dispatched the same day.',
  path: '/mobile-tyre-fitting-sheffield',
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

export default function SheffieldPage() {
  return (
    <div className="bg-[#fcf9f8] text-[#1c1b1b] font-body-md">
      <JsonLd data={_serviceSchema} className="schemantra" />
      <JsonLd data={_organizationSchema} />
      <JsonLd data={_websiteSchema} />
      <JsonLd data={_automotiveBusinessSchema} />
      <main>

        {/* ── 1. HERO ───────────────────────────────────────── */}
        <section className="relative lg:min-h-[600px] flex items-center justify-center lg:justify-start text-center lg:text-left px-4 sm:px-8 lg:px-16 overflow-hidden">
          <HeroMapBackground />

          <div className="relative z-10 w-full max-w-2xl mx-auto lg:mx-0 py-10 sm:py-14 lg:py-20 [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_2px_12px_rgba(0,0,0,0.7)] lg:[text-shadow:none]">

            <div>
              <HeroBadge>24/7 Emergency Mobile Tyre Service</HeroBadge>
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white mb-3 sm:mb-4 leading-[1.1] font-black text-balance"
              style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.02em' }}
            >
              24/7 Mobile Tyre Fitting Sheffield
            </h1>

            <p className="text-white/95 lg:text-white/80 text-base leading-relaxed mb-5 sm:mb-6">
              Emergency tyre replacement, mobile puncture repair and roadside tyre assistance in Sheffield, with same-day dispatch.
            </p>

            <HeroPostcodes slug="sheffield" />

            {/* CTAs */}
            <HeroCtaButtons />
            <HeroTrustBadges className="mt-5 sm:mt-6" />

          </div>
        </section>

        <HeroQuoteSection area="Sheffield" />

        {/* ── 2. REVIEWS ────────────────────────────────────── */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-3 block">
                Google Reviews
              </span>
              <h2
                className="text-2xl sm:text-[32px] font-bold text-[#0f172a] mb-4"
                style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.01em' }}
              >
                What Our Customers Say
              </h2>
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
            <ReviewsCarousel offset={253} />
            <ReviewsCtas />
          </div>
        </section>

        {/* ── 3. SERVICES ───────────────────────────────────── */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-16">
              <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-2 block">
                What We Do
              </span>
              <h2
                className="text-2xl sm:text-[32px] font-bold text-slate-900 mb-3 leading-tight"
                style={{ fontFamily: 'var(--font-work-sans)', letterSpacing: '-0.01em' }}
              >
                24/7 Mobile Tyre Fitting &amp; Emergency Tyre Repair In Sheffield
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-base">
                Mobile tyre fitting, emergency tyre replacement and puncture repair across Sheffield. We come to your home, workplace or roadside location 24/7, dispatching the same day.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Emergency%20Tyre%20Fitting%20one%20Stop-airanko-gsjvsGamoet8drKwCMHYr6LH5Ni6ZI.webp',
                  title: 'Mobile Tyre Fitting',
                  desc: 'Mobile tyre fitting at your home, workplace or roadside location anywhere in Sheffield. Fast response with premium and budget tyre options available.',
                  badge: 'FAST RESPONSE',
                  href: '/mobile-tyre-fitting',
                },
                {
                  img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Home%20Tyre%20Fitting%20One%20Stop-airanko-kPAsyn08SjxXwLwCVhxre5zM9jWBTs.webp',
                  title: 'Home Tyre Fitting',
                  desc: 'Same day tyre fitting at your home across Sheffield, without the hassle of visiting a garage.',
                  badge: 'AT YOUR DOOR',
                  href: '/home-tyre-fitting',
                },
                {
                  img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Puncture%20Repair%20One%20Stop-airanko-sfmhLvDbSYmhoMprTVOHCcIWEgJvHf.webp',
                  title: 'Mobile Tyre Repair',
                  desc: 'Professional mobile puncture repair across Sheffield, carried out on-site where safe and suitable.',
                  badge: 'CERTIFIED REPAIR',
                  href: '/mobile-tyre-repair',
                },
                {
                  img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/One%20Stop%20Jumpstart%20image-airanko-cXmOrXcdtaIBMNQOMCIOiPj1C290RG.webp',
                  title: 'Jump Start',
                  desc: 'Flat battery as well as a flat tyre? Our mobile jump start service gets you back on the road in minutes, available 24/7 across Sheffield.',
                  badge: '24/7 SERVICE',
                  href: '/jump-start',
                },
                {
                  img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tyre%20pressure%20monitor-airanko-sjz7PL2Pv4N9jlPWtz5Wa1q8XO0FgP.webp',
                  title: 'TPMS Reset',
                  desc: 'Tyre pressure monitoring system reset and sensor checks across Sheffield after every fitting or repair.',
                  badge: 'ALL VEHICLES',
                  href: '/tpms-reset',
                },
                {
                  img: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Locking%20nut%20removal-airanko%20%281%29-ONBmqaZHMozU0jjrxbPe5J7C4zRQkS.webp',
                  title: 'Locking Nut Removal',
                  desc: 'Specialist, damage-free locking wheel nut removal across Sheffield using professional tools.',
                  badge: 'DAMAGE FREE',
                  href: '/locking-nut-removal',
                },
                {
                  img: '/images/professional-mobile-tyre-fitting.webp',
                  title: 'Roadside Assistance',
                  desc: 'Emergency roadside support for tyre and vehicle problems across Sheffield, wherever you get stranded.',
                  badge: '24/7 SUPPORT',
                  href: '/roadside-assistance',
                },
              ].map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  className="service-card group bg-white rounded-2xl shadow-sm overflow-hidden border-b-4 border-[#b70011]"
                >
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
                    <span className="absolute top-3 left-3 text-xs font-bold text-white bg-[#b70011] px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3
                      className="text-base sm:text-lg font-semibold mb-2 text-[#0f172a]"
                      style={{ fontFamily: 'var(--font-work-sans)' }}
                    >
                      {card.title}
                    </h3>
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
                <p className="text-slate-400 text-base">
                  Speak directly to a technician for an instant quote and arrival time.
                </p>
              </div>
              <a
                href="tel:+447759708646"
                className="cta-btn cta-call bg-[#dc2626] text-white font-black px-8 py-4 rounded-xl text-xl sm:text-2xl hover:scale-105 transition-transform shadow-lg shadow-red-900/20 whitespace-nowrap"
                style={{ fontFamily: 'var(--font-work-sans)' }}
              >
                07759 708 646
              </a>
            </div>
          </div>
        </section>

        {/* ── 4. EXPERT SECTION ─────────────────────────────── */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="w-full lg:w-1/2 relative pb-8 sm:pb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="relative z-10 rounded-2xl sm:rounded-3xl shadow-2xl border-4 sm:border-8 border-slate-50 w-full object-cover"
                src="/images/tyre-fitting-in-emergency.webp"
                alt="One Stop Mobile Tyres 24/7 van with its side door open on a call-out, mobile tyre fitting in Sheffield"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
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
              <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-3 block">
                What You Can Expect
              </span>
              <h2
                className="text-2xl sm:text-4xl lg:text-5xl text-[#0f172a] mb-5 sm:mb-8 leading-tight font-bold"
                style={{ fontFamily: 'var(--font-work-sans)' }}
              >
                Expert Mobile Tyre Fitting Service Across Sheffield
              </h2>
              <p className="text-slate-600 mb-6 sm:mb-8 leading-relaxed text-base sm:text-lg">
                One Stop Mobile Tyres 24/7 provides day-and-night mobile tyre fitting in Sheffield, helping drivers get back on the road quickly when they experience a puncture, tyre blowout or damaged tyre.
                Our mobile tyre experts come directly to your home, workplace or roadside location anywhere in Sheffield and surrounding areas.
                We supply and fit premium and budget tyres, carry out mobile puncture repairs where safe and suitable, and provide emergency tyre replacement services throughout Sheffield.
                If you&apos;re searching for mobile tyre fitting near me in Sheffield, our same-day dispatch team is available day and night.
              </p>
              <ul className="space-y-4 sm:space-y-5 text-left">
                <FeatureItem
                  icon="bolt"
                  title="24/7 Mobile Tyre Fitting"
                  desc="Tyres fitted at your home, workplace or roadside location."
                />
                <FeatureItem
                  icon="engineering"
                  title="Emergency Tyre Replacement"
                  desc="Fast replacement of damaged or unsafe tyres across the region."
                />
                <FeatureItem
                  icon="sell"
                  title="Mobile Puncture Repair"
                  desc="Professional puncture repairs where safe and suitable."
                />
              </ul>
            </div>
          </div>
        </section>

        {/* ── 4b. SHEFFIELD SERVICE GUIDE (unique local content) ── */}
        <CityServiceGuide
          eyebrow="Sheffield Mobile Tyre Services"
          heading="Mobile Tyre Fitting and Emergency Tyre Replacement in Sheffield"
          intro="Sheffield's hills, potholed side streets and fast routes like the Parkway are hard on tyres. Our mobile tyre fitters come to your home, workplace or roadside location across the S postcodes with the tyre and equipment to fix it there."
          sections={[
            {
              title: 'Fitting tyres safely on Sheffield hills',
              body: 'A car cannot be jacked up safely on a steep slope. In areas like Crookes, Walkley and Gleadless, if your car is parked on a steep street we may ask to move it a short distance to flatter ground, or to a nearby car park, before we start. Tell us when you call and we will plan the safest spot with you.',
            },
            {
              title: 'Emergency and mobile tyre replacement in Sheffield',
              body: 'Sidewall damage from kerbs and potholes, a blowout on the Parkway or a tyre that has been driven flat all need a new tyre. We bring one in your size and fit and balance it where you are. Send your registration or tyre size and we will confirm availability before we set off.',
              link: { href: '/emergency-mobile-tyre-fitting', label: 'Emergency tyre fitting' },
            },
            {
              title: 'Mobile puncture repair in Sheffield',
              body: 'A screw or nail in the central part of the tread can often be repaired to BS AU 159. We take the tyre off and check the inside first. If the damage is in the shoulder or sidewall, or the tyre has been run flat, it cannot be repaired safely and we will quote for a replacement instead.',
              link: { href: '/mobile-tyre-repair', label: 'Mobile tyre repair' },
            },
            {
              title: 'M1 junctions, the Parkway and Meadowhall',
              body: 'For a flat on the M1 between Junctions 33 and 35, or on the A630 Parkway, leave at the next exit if you can do so safely, or stop in an emergency area or on the hard shoulder and wait behind the barrier. Once you are off the motorway, a nearby car park, such as those around Meadowhall, is usually a safer place for us to work than the roadside.',
              link: { href: '/motorway-tyre-replacement', label: 'Motorway tyre replacement' },
            },
            {
              title: 'Homes, students and the Peak District edge',
              body: 'We fit tyres on driveways in Ecclesall, Dore and Fulwood, outside student houses in Broomhill and Crookes, and on the roads out towards the Peak District. On rural roads like the A57, pull into a lay-by or a safe gateway and share your location pin with us.',
              link: { href: '/home-tyre-fitting', label: 'Home tyre fitting' },
            },
            {
              title: 'Available day and night',
              body: 'We take calls 24 hours a day, including weekends and bank holidays. We can also remove locking wheel nuts without the key, reset TPMS warning lights after fitting and jump start a flat battery.',
              link: { href: '/locking-nut-removal', label: 'Locking wheel nut removal' },
            },
          ]}
        />

        {/* ── 5. WHY SHEFFIELD DRIVERS CHOOSE US ────────────── */}
        <WhyChooseUs city="Sheffield" image="/images/tyres-fitting-anywhere.webp" responseTitle="Same-Day Dispatch" responseDesc="Directly employed technicians dispatched the same day — at home, work, or roadside." />

        {/* ── 6. BRAND CAROUSEL ─────────────────────────────── */}
        <BrandCarousel />

        {/* ── NEARBY AREAS ───────────────────────────────────── */}
        <NearbyAreas currentSlug="sheffield" />

        {/* ── LOCAL AREA DETAILS ─────────────────────────────── */}
        <LocalAreaInfo currentSlug="sheffield" />

        {/* ── 7. FAQ ────────────────────────────────────────── */}
        <CityFaq
          canonical="https://onestoptyres247.co.uk/mobile-tyre-fitting-sheffield"
          city="Sheffield"
          faqs={[
            {
              q: 'How quickly can you reach me in Sheffield?',
              a: 'We are a directly employed team, and for Sheffield we dispatch on a same-day basis rather than a fixed minute count. Call or WhatsApp us your postcode and we will confirm your arrival window.',
            },
            {
              q: 'What areas of Sheffield do you cover?',
              a: 'We cover Sheffield city centre and the surrounding S1 – S36, S18 postcode area, including Chapeltown, Hillsborough, Ecclesfield and Rotherham, near the M1 and A61.',
            },
            {
              q: 'How much does mobile tyre fitting cost in Sheffield?',
              a: 'The cost depends on your tyre size, the brand and whether a repair is possible. Send us your registration or tyre size and postcode and we will give you a price before you book.',
            },
            {
              q: 'Can you fit a tyre if my car is parked on a steep hill?',
              a: 'We cannot safely jack a car on a steep slope. If the car can be moved slowly a short distance, we will help you find flatter ground or a car park nearby. If it cannot be moved, tell us when you call and we will plan the safest approach.',
            },
            {
              q: 'How long does mobile tyre fitting take?',
              a: 'Once the fitter arrives, a single tyre usually takes well under an hour to repair or replace, including balancing. Seized wheel nuts or a missing locking nut key can add time.',
            },
            {
              q: 'Do you fit run-flat, van and electric car tyres in Sheffield?',
              a: 'Yes. Let us know your tyre size, which is printed on the tyre sidewall, so we can bring the right run-flat, van or EV tyre.',
            },
            {
              q: 'How far can I drive on a space-saver spare?',
              a: 'Most space-saver spares are limited to 50mph and are only meant for short distances. Check the label on the wheel or your handbook, and call us to replace the damaged tyre where you are.',
            },
            {
              q: 'Can I get same-day tyre fitting booked in Sheffield?',
              a: "In most cases, yes. Tell us your vehicle and tyre size when you call and we'll confirm whether a same-day Sheffield appointment is available before you commit.",
            },
            {
              q: 'Can you repair a puncture in Sheffield instead of replacing the tyre?',
              a: "Often, yes. Our technician inspects the tyre first, and if it can be safely repaired to British Standard BS AU 159 we'll do that instead of selling you a full replacement.",
            },
          ]}
        />

        {/* ── 8. FINAL CTA ──────────────────────────────────── */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-[#f0edec] relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-h2 text-xl sm:text-2xl lg:text-h2 mb-4 sm:mb-5 leading-tight">Need a Tyre Fitted in Sheffield Right Now?</h2>
            <p className="font-body-lg text-base lg:text-lg text-[#5c403c] leading-relaxed mb-6 sm:mb-8">Don&apos;t wait by the roadside. Call our dedicated Sheffield line and get a technician dispatched the same day.</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center mt-4 sm:mt-6">
              <a
                className="cta-btn cta-call flex items-center justify-center gap-2 sm:gap-3 bg-[#dc2626] hover:bg-[#b70011] text-white px-6 sm:px-10 py-4 sm:py-5 rounded-lg font-call-to-action text-base transition-all shadow-xl"
                href="tel:+447759708646"
              >
                <span aria-hidden="true" data-nosnippet className="material-symbols-outlined text-xl sm:text-2xl">phone_in_talk</span>
                07759 708 646
              </a>
              <a
                className="cta-btn cta-btn-wa flex items-center justify-center gap-2 sm:gap-3 bg-[#1c1b1b] hover:bg-slate-800 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-lg font-call-to-action text-base transition-all shadow-xl"
                href="https://wa.me/447759708646"
              >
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
