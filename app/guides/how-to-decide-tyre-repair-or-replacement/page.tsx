import type { ReactNode } from 'react'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema, faqSchema, articleSchema, SITE_URL } from '@/lib/schema'
import {
  GuideHero, FeaturedImage, QuickAnswer, H2, P, Table, CheckList, BoldCheckList, GuideCta, FaqSection, linkClass as link,
} from '@/components/GuideParts'

const TITLE = 'Tyre Repair or Replacement? How to Decide'
const DESCRIPTION =
  'Should you repair or replace a damaged tyre? Learn which punctures can be repaired, warning signs to check and when a new tyre is needed.'
const SLUG = 'guides/how-to-decide-tyre-repair-or-replacement'
const PAGE_URL = `${SITE_URL}/${SLUG}`
const HEADLINE = 'Tyre Repair or Replacement? How to Decide'
const IMAGE = '/images/tyre-repair-or-replacement.webp'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'One Stop Mobile Tyres 24/7',
    type: 'article',
    publishedTime: '2026-12-01',
    images: [{ url: IMAGE, width: 1600, height: 1200 }],
  },
}

const _breadcrumbSchema = breadcrumbSchema([
  { name: 'Home', item: SITE_URL },
  { name: 'Guides', item: `${SITE_URL}/guides` },
  { name: 'Tyre Repair or Replacement?', item: PAGE_URL },
])

const _articleSchema = articleSchema({
  slug: SLUG,
  headline: HEADLINE,
  description: DESCRIPTION,
  image: `${SITE_URL}${IMAGE}`,
  datePublished: '2026-12-01',
})

// `text` feeds the FAQ schema; `a` (when set) is what renders on the page with links.
const faqs: { q: string; text: string; a?: ReactNode }[] = [
  {
    q: 'Can a tyre be repaired twice?',
    text: 'Sometimes, but it depends on the position and condition of the previous repair, the distance between repairs and the requirements of BS AU 159. The fitter must remove the tyre and inspect it internally before deciding whether another repair is permitted. If the previous repair is unsuitable or the tyre has additional damage, replacement may be necessary.',
  },
  {
    q: 'Can run-flat tyres be repaired?',
    text: "Some run-flat tyres may be repairable, but it depends on the tyre manufacturer's guidance and the tyre's condition. Driving on a run-flat tyre after losing pressure can cause internal damage even if the outside looks normal. The fitter must inspect it and check the manufacturer's repair policy before recommending a repair or replacement.",
    a: (
      <>
        Some run-flat tyres may be repairable, but it depends on the tyre manufacturer&apos;s
        guidance and the tyre&apos;s condition. Driving on a run-flat tyre after losing pressure can
        cause internal damage even if the outside looks normal. The fitter must inspect it and check
        the manufacturer&apos;s repair policy before recommending a repair or replacement. See our{' '}
        <a href="/guides/run-flat-vs-normal-tyres-manchester" className={link}>run-flat vs normal tyres</a> guide.
      </>
    ),
  },
  {
    q: 'How long does a tyre puncture repair take?',
    text: 'The time depends on the damage, wheel type and accessibility. A proper repair normally involves removing the wheel, taking the tyre off the rim, inspecting it internally and externally, carrying out the repair, refitting the tyre and checking the pressure. Ask your fitter for an estimated time when booking.',
  },
  {
    q: 'Is an outside tyre plug a permanent repair?',
    text: 'An external plug alone should not be assumed to be a permanent repair. It does not allow the fitter to inspect the inside of the tyre. A permanent repair must use an appropriate method and comply with the applicable repair standard.',
  },
  {
    q: 'What should I do if I have a flat tyre right now?',
    text: "Safety comes first. If you are on a motorway or another busy road, do not attempt to change the tyre yourself. Follow the Highway Code's breakdown guidance, use an emergency refuge area or hard shoulder where appropriate, and contact the relevant emergency or breakdown service. On a motorway, call 999 if you are in a dangerous position or need emergency assistance. If you are in a safe place away from moving traffic, avoid driving on the flat tyre. Continuing to drive can damage the tyre and wheel. Arrange professional assistance and explain your location and the type of damage.",
    a: (
      <>
        Safety comes first. If you are on a motorway or another busy road, do not attempt to change
        the tyre yourself. Follow the Highway Code&apos;s breakdown guidance, use an emergency refuge
        area or hard shoulder where appropriate, and contact the relevant emergency or breakdown
        service. On a motorway, call 999 if you are in a dangerous position or need emergency
        assistance. Read{' '}
        <a href="/guides/what-to-do-flat-tyre-m60-manchester-motorway" className={link}>
          what to do with a flat tyre on the motorway
        </a>.
        <span className="block mt-3">
          If you are in a safe place away from moving traffic, avoid driving on the flat tyre.
          Continuing to drive can damage the tyre and wheel. Arrange professional assistance and
          explain your location and the type of damage.
        </span>
      </>
    ),
  },
  {
    q: 'Does pothole damage mean I need a new tyre?',
    text: "Not always. A small puncture in the permitted tread repair area may be repairable after inspection. However, a sidewall bulge, deep cut or exposed cords indicate serious damage and usually mean the tyre must be replaced. A pothole can also damage the wheel or suspension, so have the vehicle checked if you notice vibration, unusual noises or steering problems after an impact. If you need to make a claim for pothole damage, keep photographs of the road defect and vehicle damage, along with the date, location and repair receipts. Any claim will depend on the circumstances and the relevant authority's procedures.",
    a: (
      <>
        Not always. A small puncture in the permitted tread repair area may be repairable after
        inspection. However, a sidewall bulge, deep cut or exposed cords indicate serious damage and
        usually mean the tyre must be replaced. A pothole can also damage the wheel or suspension, so
        have the vehicle checked if you notice vibration, unusual noises or steering problems after
        an impact.
        <span className="block mt-3">
          If you need to make a claim for pothole damage, keep photographs of the road defect and
          vehicle damage, along with the date, location and repair receipts. Any claim will depend on
          the circumstances and the relevant authority&apos;s procedures. Our{' '}
          <a href="/guides/pothole-tyre-damage-claim" className={link}>pothole tyre damage guide</a>{' '}
          explains how to claim.
        </span>
      </>
    ),
  },
  {
    q: 'Do you cover Tameside and Trafford?',
    text: 'Yes, One Stop Mobile Tyres 24/7 provides mobile tyre services across Greater Manchester, including Tameside and Trafford. Availability depends on your postcode, current bookings and traffic conditions. Contact us with your location and tyre details to confirm whether we can attend. If you are in these areas, visit our pages for mobile tyre fitting in Tameside and mobile tyre fitting in Trafford for more local service information.',
    a: (
      <>
        Yes, One Stop Mobile Tyres 24/7 provides mobile tyre services across Greater Manchester,
        including Tameside and Trafford. Availability depends on your postcode, current bookings and
        traffic conditions. Contact us with your location and tyre details to confirm whether we can
        attend.
        <span className="block mt-3">
          If you are in these areas, visit our pages for{' '}
          <a href="/mobile-tyre-fitting-tameside" className={link}>mobile tyre fitting in Tameside</a> and{' '}
          <a href="/mobile-tyre-fitting-trafford" className={link}>mobile tyre fitting in Trafford</a> for
          more local service information.
        </span>
      </>
    ),
  },
]

const repairConditions: [string, string][] = [
  ['Puncture location:', 'The damage must be within the permitted central tread repair area. Sidewall and shoulder damage is generally not suitable for a permanent repair.'],
  ['Puncture size:', 'The penetration must be within the maximum size allowed by the repair standard. For many car tyres, this is up to 6mm, but the permitted area and limits depend on tyre specifications.'],
  ['Internal condition:', 'The tyre must not have internal damage caused by driving while under-inflated or flat.'],
  ['Tread condition:', 'The tyre must have sufficient tread and must not be worn below the legal limit.'],
  ['Previous repairs:', 'Existing repairs must comply with the applicable standard and must not prevent another safe repair.'],
  ['Overall condition:', 'The tyre must not have structural damage, serious cracking, bead damage or other defects that make it unsafe.'],
]

const damageTable = [
  ['Small nail or screw in the central tread', 'May be repairable', 'Depends on the size, location and internal condition'],
  ['Puncture in the sidewall', 'Replace', 'The sidewall flexes during driving and is not suitable for a normal permanent puncture repair'],
  ['Puncture near the shoulder', 'Usually replace', 'The damage may fall outside the permitted repair area'],
  ['Bulge or bubble', 'Replace', 'Can indicate internal structural damage'],
  ['Large cut or tear', 'Replace', 'The tyre structure may be compromised'],
  ['Tyre driven while flat', 'Requires inspection; often replace', 'Driving without sufficient pressure can cause internal damage'],
  ['Tread below the legal limit', 'Replace', 'The tyre does not meet the legal tread-depth requirement'],
  ['Old, cracked or deteriorated tyre', 'Usually replace', "Deterioration can affect the tyre's safety and condition"],
]

const temporaryFixes: [string, string][] = [
  ['Tyre sealant:', 'Sealant may temporarily reduce air loss, depending on the type of damage and the product instructions. It can also affect whether a tyre can be repaired later. Tell the fitter if you have used a sealant kit.'],
  ['Space-saver spare wheel:', 'A space-saver is designed for temporary use. Follow the speed and distance restrictions provided by the vehicle or spare-wheel manufacturer.'],
]

const checklist: [string, string][] = [
  ['Where is the damage?', 'Is it in the central tread, near the shoulder or on the sidewall?'],
  ['How large is the puncture?', 'The size and type of damage affect whether a repair is permitted.'],
  ['Was the tyre driven while flat or under-inflated?', 'This can cause internal damage that is not visible from the outside.'],
  ['How much tread is left?', 'Check whether the tyre meets the legal tread-depth requirement.'],
  ["What is the tyre's age and condition?", 'Look for cracking, deterioration or other signs of wear.'],
  ['Is there a bulge, cut or exposed cord?', 'These can indicate serious damage.'],
  ['Has the tyre been repaired before?', 'Previous repairs must be checked before another repair is considered.'],
]

export default function TyreRepairOrReplacementGuide() {
  return (
    <div className="text-[#1c1b1b]" style={{ fontFamily: 'var(--font-inter)' }}>
      <JsonLd data={_breadcrumbSchema} />
      <JsonLd data={_articleSchema} />
      <JsonLd data={faqSchema(faqs.map((f) => ({ q: f.q, a: f.text })))} />

      <GuideHero
        crumb="Tyre Repair or Replacement?"
        badge="Safety Guide"
        title={HEADLINE}
        published="1 December 2026"
        readTime="9 min read"
      />

      {/* ── ARTICLE BODY ─────────────────────────────────────────── */}
      <article className="py-12 sm:py-16 px-5 sm:px-8 bg-white">
        <div className="max-w-3xl mx-auto">

          <FeaturedImage
            src={IMAGE}
            alt="Car on a driveway with a wheel removed and a jack in place while a mobile fitter checks whether the tyre can be repaired or needs replacing"
            width={1600}
            height={1200}
          />

          <QuickAnswer>
            A damaged tyre does not always need replacing. A small puncture in the central tread area
            may be repairable, provided the tyre is otherwise in suitable condition and has not suffered
            internal damage. However, damage to the sidewall, a bulge, a deep cut or signs of structural
            failure usually mean the tyre needs replacing.
          </QuickAnswer>

          <P className="mb-4">
            The safest way to decide is to have the tyre inspected internally and externally by a
            trained tyre professional. The damage may look minor from the outside but could be more
            serious inside.
          </P>
          <P>
            If you have a puncture, our{' '}
            <a href="/mobile-tyre-repair" className={link}>emergency puncture repair</a> service can
            inspect the tyre and advise whether a repair or replacement is appropriate.
          </P>

          <H2>When can a tyre be repaired?</H2>
          <P className="mb-4">
            In the UK, permanent puncture repairs should follow the relevant requirements of British
            Standard BS AU 159. A repair may be possible when the damage is within the permitted repair
            area and the tyre passes a full inspection. For a typical passenger car tyre, the following
            conditions are important:
          </P>
          <BoldCheckList items={repairConditions} />
          <P className="mb-4">
            A tyre must be removed from the wheel so the fitter can inspect both its internal and
            external surfaces. A puncture that appears repairable from the outside may reveal damage
            inside the casing.
          </P>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-5 mb-6 text-slate-700 leading-relaxed">
            <strong className="text-[#0f172a]">Important:</strong> These are general guidelines, not a
            guarantee that a tyre can be repaired. A trained fitter must assess the damage and follow
            the applicable repair requirements and tyre manufacturer&apos;s guidance.
          </div>

          <H2>When must a tyre be replaced?</H2>
          <P className="mb-4">
            Some types of tyre damage cannot be repaired safely. In these situations, replacing the
            tyre is the appropriate option.
          </P>
          <Table head={['Tyre damage', 'Repair or replacement?', 'Reason']} rows={damageTable} />
          <P>
            A bulge, exposed cords or serious structural damage should never be ignored. If you notice
            any of these signs, avoid driving on the tyre and arrange a professional inspection.
          </P>

          <H2>Why a proper tyre repair is more than just a plug</H2>
          <P className="mb-4">
            A plug pushed into a puncture from the outside may temporarily stop air escaping, but it
            does not allow the fitter to inspect the inside of the tyre.
          </P>
          <P className="mb-4">
            A proper permanent repair involves removing the tyre from the wheel and checking it
            internally and externally. The damaged area is then prepared and repaired using an
            appropriate repair unit in accordance with the relevant standard.
          </P>
          <P className="mb-4">
            This inspection is important because a tyre can suffer internal damage after being driven
            with low pressure, even when the outside looks relatively normal.
          </P>
          <P>
            A quick external plug should not be treated as a permanent repair unless the repair method
            and work comply with the applicable requirements.
          </P>

          <H2>Temporary fixes: sealant and space-saver tyres</H2>
          <P className="mb-4">
            Sealant kits and space-saver spare wheels can help you reach a safe location, but they are
            not substitutes for a proper tyre inspection and permanent repair.
          </P>
          <BoldCheckList items={temporaryFixes} />
          <P>
            Once you are somewhere safe, arrange for the damaged tyre to be inspected. Do not continue
            driving on a temporary solution longer than the manufacturer&apos;s instructions allow.
          </P>

          <H2>How to decide: a simple tyre inspection checklist</H2>
          <P className="mb-4">Before arranging a repair or replacement, consider these questions:</P>
          <BoldCheckList items={checklist} />
          <P className="mb-4">
            For cars in the UK, the legal minimum tread depth is 1.6mm across the central
            three-quarters of the tread and around the entire circumference of the tyre.
          </P>
          <P>
            If you notice a bulge, sidewall damage, exposed cords or signs that the tyre has been driven
            flat, do not assume it can be repaired. Arrange a professional inspection and avoid driving
            if the tyre may be unsafe. For more detail on each warning sign, see our guide on{' '}
            <a href="/guides/how-to-tell-if-your-tyre-can-be-repaired-or-needs-replacing" className={link}>
              how to tell if your tyre can be repaired
            </a>.
          </P>

          <H2>Is tyre repair cheaper than replacement?</H2>
          <P className="mb-4">
            A tyre repair is usually less expensive than buying a new tyre. However, cost should never
            be the only factor when deciding what to do.
          </P>
          <P className="mb-4">
            If the damage is within the permitted repair area and the tyre passes inspection, a repair
            may be a practical option. If the tyre has structural damage or does not meet the repair
            requirements, replacement is the safer choice.
          </P>
          <P className="mb-4">
            When comparing replacement costs, consider the tyre brand, size, load rating, speed rating
            and any additional fitting charges. Ask for a clear quote before agreeing to the work.
          </P>
          <P>
            If you are comparing the cost of a new tyre and mobile fitting, read our guide to{' '}
            <a href="/guides/how-much-does-mobile-tyre-fitting-cost-uk" className={link}>
              mobile tyre fitting costs in the UK
            </a>{' '}
            for more information about the factors that affect the price.
          </P>

          <H2>What if the tyre is repairable but old?</H2>
          <P className="mb-4">
            A tyre may have a repairable puncture but still be approaching the end of its useful life.
          </P>
          <P className="mb-4">
            Before repairing it, consider the remaining tread, visible cracking, general condition and
            any previous damage. A tyre that is heavily worn or deteriorating may be better replaced,
            even if the puncture itself could be repaired.
          </P>
          <P className="mb-4">
            There is no single age that automatically means every tyre must be replaced. Its condition,
            use, storage history and the vehicle manufacturer&apos;s advice all matter.
          </P>
          <P>
            Ask the fitter to assess the tyre and explain whether a repair is worthwhile or whether
            replacement would be the better option.
          </P>

          <H2>Can I drive on a repaired tyre?</H2>
          <P className="mb-4">
            A tyre that has been repaired in accordance with the applicable standard and manufacturer
            guidance can generally return to service after a satisfactory inspection.
          </P>
          <P className="mb-4">
            However, this depends on the tyre&apos;s condition and the quality of the repair. Follow any
            advice given by the fitter and check the{' '}
            <a href="/guides/tyre-pressure-cold-weather" className={link}>tyre pressure</a> regularly.
          </P>
          <P>
            If you notice air loss, vibration, unusual noise or the vehicle pulling to one side, stop
            somewhere safe and arrange another inspection. Do not ignore changes in the way your
            vehicle handles.
          </P>

          <H2>Tyre repair in Greater Manchester</H2>
          <P className="mb-4">
            If you are in Greater Manchester,{' '}
            <a href="/" className={link}>One Stop Mobile Tyres 24/7</a> can inspect a punctured tyre at
            your location and advise whether it can be repaired or needs replacing.
          </P>
          <P className="mb-4">
            We are based at Alliance Mill, Willow Street, Oldham OL1 3QH, and provide mobile tyre
            assistance at homes, workplaces and suitable roadside locations across the region.
          </P>
          <P className="mb-4">
            Availability and arrival times depend on your postcode, current bookings and traffic
            conditions. Contact our team with your location and tyre details so we can confirm what
            service is available.
          </P>
          <P className="mb-4">
            We cover locations across the United Kingdom, including Greater Manchester,{' '}
            <a href="/mobile-tyre-fitting-bury" className={link}>Bury</a>,{' '}
            <a href="/mobile-tyre-fitting-tameside" className={link}>Tameside</a> and{' '}
            <a href="/mobile-tyre-fitting-trafford" className={link}>Trafford</a>. You can also visit
            our <a href="/service-area" className={link}>local service pages</a> for more information
            about mobile tyre fitting in your area.
          </P>
          <P>
            If you are dealing with a tyre emergency, make sure you are in a safe location before
            contacting us. We do not carry out work on a live carriageway or motorway hard shoulder.
          </P>

          <GuideCta
            title="Need help deciding whether your tyre can be repaired?"
            text="Contact One Stop Mobile Tyres 24/7 with your location and tyre details. Our team can advise on the available service and help you arrange an inspection or replacement where needed."
          />

        </div>
      </article>

      <FaqSection faqs={faqs.map((f) => ({ q: f.q, a: f.a ?? f.text }))} />
    </div>
  )
}
