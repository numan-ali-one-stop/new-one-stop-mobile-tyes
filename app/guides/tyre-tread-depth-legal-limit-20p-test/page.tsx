import type { ReactNode } from 'react'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, BUSINESS_ID } from '@/lib/schema'
import {
  GuideHero, FeaturedImage, QuickAnswer, H2, P, Table, CheckList, BoldCheckList, GuideCta, FaqSection, linkClass as link,
} from '@/components/GuideParts'

const TITLE = 'Tyre Tread Depth UK: Legal Limit and the 20p Test'
const DESCRIPTION =
  'What is the legal tyre tread depth in the UK? Learn how to check it with the 20p test, the penalties for worn tyres and when to replace them.'
const SLUG = 'guides/tyre-tread-depth-legal-limit-20p-test'
const PAGE_URL = `${SITE_URL}/${SLUG}`
const HEADLINE = 'How to Check Your Tyre Tread Depth: UK Legal Limit and the 20p Test'
const IMAGE = '/images/tyre-tread-depth-check.webp'
const PUBLISHED = '2026-12-02'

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
    publishedTime: PUBLISHED,
    images: [{ url: IMAGE, width: 1600, height: 1200 }],
  },
}

// `text` feeds the FAQ schema; `a` (when set) is what renders on the page with links.
const faqs: { q: string; text: string; a?: ReactNode }[] = [
  {
    q: 'What is the legal minimum tyre tread depth in the UK?',
    text: 'For cars, light vans and light trailers, the legal minimum is 1.6mm across the central three-quarters of the tread, around the entire circumference of the tyre.',
  },
  {
    q: 'Does the 20p test actually work?',
    text: 'The 20p test is a useful quick check, not a precise measurement. If you can see the outer band of the coin when it is placed in the main tread grooves, your tread may be close to or below the legal limit and should be measured with a tread depth gauge or checked by a tyre professional.',
  },
  {
    q: 'What is the penalty for driving with bald tyres?',
    text: 'You can be fined up to £2,500 and receive 3 penalty points for each tyre that does not meet the legal requirements. With four illegal tyres, that could mean up to £10,000 in fines and 12 points, which is enough for a driving ban.',
  },
  {
    q: 'When should I replace my tyres?',
    text: 'You must replace a tyre before it reaches 1.6mm. Many tyre safety organisations recommend considering replacement at around 3mm, because grip on wet roads falls noticeably as tread wears. Replace a tyre sooner if it has a bulge, a deep cut, sidewall damage or cracking.',
  },
  {
    q: 'Do front and rear tyres wear at the same rate?',
    text: 'Usually not. Tyres on the driven and steering axle often wear faster, so on most front-wheel-drive cars the front tyres wear first. Check all four tyres, including the inner edges, rather than assuming they are the same.',
  },
  {
    q: 'Will my car fail its MOT if the tread is too low?',
    text: 'Yes. A tyre with tread below 1.6mm across the central three-quarters of the tread is an MOT failure. Tyre damage such as bulges, cuts or exposed cords can also cause a failure.',
  },
  {
    q: 'Can I replace just one worn tyre?',
    text: "Often yes, if the new tyre matches the size, load and speed rating required for your car. However, the tyre on the other side of the same axle should have similar tread, and some four-wheel-drive vehicles have strict matching requirements. A fitter can advise what is right for your vehicle.",
  },
  {
    q: 'Can someone check my tread depth at home?',
    text: 'Yes. One Stop Mobile Tyres 24/7 can check your tyres at your home or workplace across Greater Manchester and replace any that are worn or damaged on the spot.',
    a: (
      <>
        Yes. <a href="/" className={link}>One Stop Mobile Tyres 24/7</a> can check your tyres at
        your home or workplace across Greater Manchester and replace any that are worn or damaged on
        the spot with our{' '}
        <a href="/mobile-tyre-replacement" className={link}>mobile tyre replacement</a> service.
      </>
    ),
  },
]

const _schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: HEADLINE,
      description: DESCRIPTION,
      inLanguage: 'en-GB',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      mainEntity: { '@id': `${PAGE_URL}#article` },
      primaryImageOfPage: { '@id': `${PAGE_URL}#image` },
    },
    {
      '@type': 'ImageObject',
      '@id': `${PAGE_URL}#image`,
      url: `${SITE_URL}${IMAGE}`,
      width: 1600,
      height: 1200,
      caption: 'Mobile tyre fitter replacing a worn tyre on a wet day',
    },
    {
      '@type': 'BlogPosting',
      '@id': `${PAGE_URL}#article`,
      mainEntityOfPage: { '@id': `${PAGE_URL}#webpage` },
      headline: HEADLINE,
      description: DESCRIPTION,
      url: PAGE_URL,
      image: { '@id': `${PAGE_URL}#image` },
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: 'en-GB',
      articleSection: 'Tyre Guides',
      author: { '@id': BUSINESS_ID },
      publisher: { '@id': BUSINESS_ID },
      keywords: [
        'tyre tread depth UK',
        'legal tyre tread depth',
        '20p tread test',
        'how to check tyre tread depth',
        'minimum tread depth 1.6mm',
        'bald tyre penalty UK',
        'when to replace tyres',
        'mobile tyre replacement Greater Manchester',
      ],
      about: [
        { '@type': 'Thing', name: 'Tyre tread depth' },
        { '@type': 'Thing', name: 'UK tyre law' },
        { '@type': 'Thing', name: 'Tyre safety checks' },
        { '@type': 'Thing', name: 'Tyre replacement' },
      ],
      mentions: [
        { '@type': 'Service', name: 'Mobile Tyre Replacement', url: `${SITE_URL}/mobile-tyre-replacement` },
        { '@type': 'Service', name: 'Mobile Tyre Fitting', url: `${SITE_URL}/mobile-tyre-fitting` },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
        { '@type': 'ListItem', position: 3, name: 'Tyre Tread Depth UK', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      url: PAGE_URL,
      inLanguage: 'en-GB',
      isPartOf: { '@id': `${PAGE_URL}#webpage` },
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.text },
      })),
    },
  ],
}

const lawRows = [
  ['Minimum tread depth', '1.6mm'],
  ['Where it is measured', 'Across the central three-quarters of the tread, around the entire circumference'],
  ['Who it applies to', 'Cars, light vans (up to 3,500kg) and light trailers'],
  ['Penalty per illegal tyre', 'Up to £2,500 fine and 3 penalty points'],
  ['MOT', 'A tyre below the legal limit is an MOT failure'],
]

const checkMethods = [
  ['20p test', 'Quick guide only', 'Free', 'A fast roadside or driveway check'],
  ['Tread wear indicators', 'Shows when a tyre reaches 1.6mm', 'Free', 'Spotting tyres that are already at the limit'],
  ['Tread depth gauge', 'Accurate to a fraction of a millimetre', 'A few pounds', 'Regular checks and planning replacement'],
]

const coinSteps = [
  'Park on level ground, turn the steering so you can see the front tyre tread clearly, and apply the handbrake.',
  'Insert a 20p coin into one of the main tread grooves, with the face of the coin pointing towards you.',
  'Look at the outer band around the edge of the coin. If the tread hides the band, the tread is likely above the legal limit.',
  'If you can see the outer band, the tread may be close to or below 1.6mm. Measure it with a gauge or have it checked.',
  'Repeat in at least three places around the tyre and across the inner, middle and outer grooves.',
  'Check every tyre, including the spare if it is a full-size wheel.',
]

const depthGuide = [
  ['Around 7 to 8mm', 'Typical depth of a new car tyre'],
  ['Above 3mm', 'Good grip; keep checking monthly'],
  ['3mm to 2mm', 'Wet grip is falling; plan to replace soon'],
  ['2mm to 1.6mm', 'Replace as soon as possible'],
  ['Below 1.6mm', 'Illegal and unsafe; do not drive on it'],
]

const wearPatterns = [
  ['Both outer edges worn', 'Under-inflation', 'Check and correct tyre pressures'],
  ['Centre of the tread worn', 'Over-inflation', 'Set pressures to the handbook figure'],
  ['One edge worn', 'Wheel alignment (tracking) out', 'Book a tracking check'],
  ['Patchy or scalloped wear', 'Worn suspension or wheel balance issues', 'Have the suspension and balancing checked'],
  ['Flat spots', 'Heavy braking or wheel lock-up', 'Inspect the tyre and replace if damaged'],
]

const mistakes: [string, ReactNode][] = [
  ['Only checking one tyre.', 'Tyres wear at different rates, so check all four every time.'],
  ['Measuring in one place.', 'Uneven wear means one groove can be legal while another is not. Check across the full width.'],
  ['Ignoring the inner edge.', 'Inside-edge wear is hard to see but common with tracking problems. Turn the steering to get a better view.'],
  [
    'Forgetting pressure.',
    <>
      Incorrect pressure speeds up wear. See our guide on{' '}
      <a href="/guides/tyre-pressure-cold-weather" className={link}>tyre pressure in cold weather</a>.
    </>,
  ],
  ['Waiting for the MOT.', 'Tyres can wear below the limit well between MOTs. A monthly check takes two minutes.'],
]

export default function TyreTreadDepthGuide() {
  return (
    <div className="text-[#1c1b1b]" style={{ fontFamily: 'var(--font-inter)' }}>
      <JsonLd data={_schema} />

      <GuideHero
        crumb="Tyre Tread Depth UK"
        badge="Tyre Safety"
        title={HEADLINE}
        published="2 December 2026"
        readTime="7 min read"
      />

      {/* ── ARTICLE BODY ─────────────────────────────────────────── */}
      <article className="py-12 sm:py-16 px-5 sm:px-8 bg-white">
        <div className="max-w-3xl mx-auto">

          <FeaturedImage
            src={IMAGE}
            alt="Mobile tyre fitter replacing a worn tyre on a wet day, with the wheel removed and the One Stop Mobile Tyres 24/7 van alongside"
            width={1600}
            height={1200}
          />

          <QuickAnswer>
            The legal minimum tyre tread depth in the UK is <strong>1.6mm</strong> across the central
            three-quarters of the tread, all the way around the tyre. You can check it quickly with the
            20p test or the tread wear indicators, but a tread depth gauge gives the most accurate
            reading. Driving on illegal tyres can cost up to <strong>£2,500 and 3 penalty points per
            tyre</strong>, and many safety experts recommend replacing tyres at around 3mm for better
            grip in the wet.
          </QuickAnswer>

          <H2>Why tread depth matters</H2>
          <P className="mb-4">
            The grooves in your tyre tread push water away from the contact patch, the small area of
            rubber touching the road. As the tread wears, there is less room for water to escape, so
            the tyre grips less and is more likely to aquaplane on wet roads.
          </P>
          <P>
            This matters most in winter, when roads are wet, cold and often covered in leaves or slush.
            A tyre that feels fine on a dry summer road can take noticeably longer to stop in the rain
            once its tread is low.
          </P>

          <H2>What is the legal tread depth in the UK?</H2>
          <Table head={['Rule', 'Details']} rows={lawRows} />
          <P>
            Penalties apply to each tyre, so four illegal tyres could mean up to £10,000 in fines and 12
            penalty points, which is enough for a driving ban. Worn or damaged tyres may also affect an
            insurance claim after an accident.
          </P>

          <H2>Three ways to check your tread depth</H2>
          <Table head={['Method', 'Accuracy', 'Cost', 'Best for']} rows={checkMethods} />
          <P className="mb-4">
            <strong className="text-[#0f172a]">Tread wear indicators</strong> are small raised bars
            moulded into the bottom of the main grooves. When the tread wears down level with these
            bars, the tyre has reached 1.6mm and must be replaced. Many tyres mark where the indicators
            are with a small triangle, logo or the letters TWI on the shoulder.
          </P>
          <P>
            <strong className="text-[#0f172a]">A tread depth gauge</strong> is the most reliable option
            for regular checks. Push the probe into the main groove, press the base flat against the
            tread and read the measurement.
          </P>

          <H2>How to do the 20p test, step by step</H2>
          <ol className="space-y-3 mb-6">
            {coinSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-[#b70011] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-slate-600 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-5 mb-6 text-slate-700 leading-relaxed">
            <strong className="text-[#0f172a]">Remember:</strong> the 20p test is a quick guide, not an
            exact measurement. If the result is borderline, measure with a gauge or ask a tyre
            professional to check.
          </div>

          <H2>When should you replace your tyres?</H2>
          <P className="mb-4">
            The law sets 1.6mm as the absolute minimum, but grip on wet roads falls well before that
            point. Use this as a rough guide:
          </P>
          <Table head={['Tread depth', 'What it means']} rows={depthGuide} />
          <P>
            Tread depth is not the only reason to replace a tyre. A bulge, a deep cut, sidewall damage,
            exposed cords or heavy cracking all mean the tyre should be inspected straight away. If you
            are unsure, read our guide on{' '}
            <a href="/guides/how-to-decide-tyre-repair-or-replacement" className={link}>
              tyre repair or replacement
            </a>.
          </P>

          <H2>What uneven tread wear is telling you</H2>
          <P className="mb-4">
            If one part of the tread is wearing faster than the rest, there is usually a cause you can
            fix. Sorting it out early makes your new tyres last longer.
          </P>
          <Table head={['Wear pattern', 'Likely cause', 'What to do']} rows={wearPatterns} />

          <H2>Tread depth and winter driving</H2>
          <P>
            Cold, wet and icy roads demand more from your tyres. Winter and all-season tyres rely on
            their deeper grooves and sipes to grip in slush and snow, and they lose much of that
            advantage as they wear. If you are choosing tyres for the colder months, compare{' '}
            <a href="/guides/winter-tyres-vs-all-season-tyres-uk" className={link}>
              winter tyres vs all-season tyres
            </a>{' '}
            and check your tread before the first cold snap.
          </P>

          <H2>Common tread depth mistakes</H2>
          <BoldCheckList items={mistakes} />

          <H2>A simple monthly tyre check</H2>
          <CheckList
            items={[
              'Check the tread depth on all four tyres in several places.',
              'Look for cuts, bulges, cracks or objects stuck in the tread.',
              "Check the pressures when the tyres are cold, using the figures in your car's handbook.",
              'Check again before any long motorway journey or when carrying a heavy load.',
            ]}
          />

          <H2>Worn tyres in Greater Manchester? We come to you</H2>
          <P className="mb-4">
            If your tread is low, you do not need to drive on worn tyres to a garage. One Stop Mobile
            Tyres 24/7 is based at Alliance Mill, Willow Street, Oldham OL1 3QH, and replaces tyres at
            homes, workplaces and safe roadside locations across Greater Manchester.
          </P>
          <P>
            Our <a href="/mobile-tyre-replacement" className={link}>mobile tyre replacement</a> service
            covers budget, mid-range and premium tyres. Find out{' '}
            <a href="/guides/how-much-does-mobile-tyre-fitting-cost-uk" className={link}>
              what mobile tyre fitting costs
            </a>{' '}
            or read{' '}
            <a href="/guides/how-does-home-tyre-fitting-work" className={link}>
              how to prepare for home tyre fitting
            </a>.
          </P>

          <GuideCta
            title="Tread getting low? Get new tyres fitted at home"
            text="Send us your registration and location and we'll quote for new tyres, fitted on your driveway or at work anywhere in Greater Manchester."
          />

        </div>
      </article>

      <FaqSection faqs={faqs.map((f) => ({ q: f.q, a: f.a ?? f.text }))} />
    </div>
  )
}
