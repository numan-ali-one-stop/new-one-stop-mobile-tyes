// Single source for the blog / guides listings (the /guides index and the homepage section).
// Add new posts here; they are shown newest first by `date`. A future `date` schedules the post:
// it stays hidden until that day (UK time). Its page must also call isPublished() — see
// app/guides/how-does-home-tyre-fitting-work/page.tsx.

export interface GuideSummary {
  title: string
  desc: string
  href: string
  image: string
  imageAlt: string
  readTime: string
  date: string // ISO yyyy-mm-dd, used for sorting
  published: string // display date
  category: string
}

const GUIDES: GuideSummary[] = [
  {
    title: 'How to Check Your Tyre Tread Depth: UK Legal Limit and the 20p Test',
    desc: 'The 1.6mm legal limit, how to do the 20p test, the penalties for bald tyres and when to replace your tyres before winter.',
    href: '/guides/tyre-tread-depth-legal-limit-20p-test',
    image: '/images/tyre-tread-depth-check.webp',
    imageAlt: 'Grey Mercedes coupe jacked up on a wet industrial estate for a worn tyre replacement, seen past the open door of a mobile tyre fitting van',
    readTime: '7 min read',
    date: '2026-12-03',
    published: '3 December 2026',
    category: 'Tyre Safety',
  },
  {
    title: 'Tyre Repair or Replacement? How to Decide',
    desc: 'Which punctures can be repaired under BS AU 159, the damage that means a new tyre, temporary fixes and a simple checklist to help you decide.',
    href: '/guides/how-to-decide-tyre-repair-or-replacement',
    image: '/images/tyre-repair-or-replacement.webp',
    imageAlt: 'Green Audi S3 with its rear wheel removed on a block-paved driveway while the tyre is checked for repair or replacement',
    readTime: '9 min read',
    date: '2026-12-01',
    published: '1 December 2026',
    category: 'Safety Guide',
  },
  {
    title: 'Home Tyre Fitting in the UK: Preparation and What to Expect',
    desc: 'How to prepare your driveway or parking space, what to have ready and what to expect when a mobile tyre fitter comes to your home.',
    href: '/guides/how-does-home-tyre-fitting-work',
    image: '/images/home-tyre-fitting-driveway-preparation.webp',
    imageAlt: 'Red Smart #1 raised on a trolley jack outside a home with the One Stop Mobile Tyres van parked behind',
    readTime: '9 min read',
    date: '2026-11-28',
    published: '28 November 2026',
    category: 'Home Fitting',
  },
  {
    title: 'How Does Mobile Tyre Replacement Work? A Step-by-Step Guide',
    desc: 'Each step of a mobile tyre replacement, what to have ready before the fitter arrives, and when a mobile fitter or a garage is the right choice.',
    href: '/guides/how-does-mobile-tyre-replacement-work',
    image: '/images/home-tyre-fitting.webp',
    imageAlt: 'One Stop Mobile Tyres 24/7 van replacing a tyre on a touring caravan outside a customer’s house',
    readTime: '7 min read',
    date: '2026-11-26',
    published: '26 November 2026',
    category: 'How It Works',
  },
  {
    title: 'How Much Does Mobile Tyre Fitting Cost in the UK?',
    desc: 'Typical UK prices, what affects the cost, what a quote should include, hidden charges to watch for and how to get an accurate price.',
    href: '/guides/how-much-does-mobile-tyre-fitting-cost-uk',
    image: '/images/professional-mobile-tyre-fitting.webp',
    imageAlt: 'Mobile tyre fitting van with its tyre machine on board beside a black SUV with its front wheel removed',
    readTime: '8 min read',
    date: '2026-11-24',
    published: '24 November 2026',
    category: 'Pricing Guide',
  },
  {
    title: 'Hit a Pothole? How to Check Your Tyre and Claim for Damage',
    desc: 'The signs a pothole has damaged your tyre, what to do straight away, and how to collect evidence and claim from the council.',
    href: '/guides/pothole-tyre-damage-claim',
    image: '/images/pothole-tyre-damage-claim.webp',
    imageAlt: 'Car tyre next to a deep pothole, showing pothole tyre damage signs, checks and how to claim',
    readTime: '7 min read',
    date: '2026-10-23',
    published: '23 October 2026',
    category: 'Tyre Safety',
  },
  {
    title: "Car Won't Start on a Cold Morning? 7 Common Causes and Quick Fixes",
    desc: 'Clicking, slow cranking or no lights? The 7 common causes of a cold-weather non-start, quick checks to try, and when a jump-start is enough.',
    href: '/guides/car-wont-start-cold-weather',
    image: '/images/car-wont-start-cold-weather.webp',
    imageAlt: 'Car with bonnet open and jump leads attached on a snowy road, car will not start in cold weather',
    readTime: '7 min read',
    date: '2026-10-23',
    published: '23 October 2026',
    category: 'Winter Driving',
  },
  {
    title: 'Winter Tyres vs All-Season Tyres in the UK: Which Should You Choose?',
    desc: 'Compare grip, cost and legality on UK roads, find out which tyre suits your driving, and see when a mobile fitter can swap them at your door.',
    href: '/guides/winter-tyres-vs-all-season-tyres-uk',
    image: '/images/winter-tyres-vs-all-season-tyres-uk.webp',
    imageAlt: 'Winter tyre on a snowy road next to an all-season tyre on a wet road',
    readTime: '6 min read',
    date: '2026-10-22',
    published: '22 October 2026',
    category: 'Buying Guide',
  },
  {
    title: 'Why Your Tyre Pressure Drops in Cold Weather (and How to Fix It)',
    desc: 'Why tyre pressure falls when the temperature drops, how often to check it, and what to do when the warning light will not go off.',
    href: '/guides/tyre-pressure-cold-weather',
    image: '/images/tyre-pressure-cold-weather.webp',
    imageAlt: 'Tyre pressure gauge held against a car tyre on a snowy road',
    readTime: '5 min read',
    date: '2026-10-22',
    published: '22 October 2026',
    category: 'Winter Driving',
  },
  {
    title: 'Tyre Safety Tips for Drivers: August Weather Guide',
    desc: "Changeable August weather is on the way — how to check your tyres before travelling and avoid a breakdown on wet or dry roads.",
    href: '/guides/tyre-safety-tips-greater-manchester-august-weather-guide',
    image: '/images/tyre-fitting-in-emergency.webp',
    imageAlt: 'One Stop Mobile Tyres 24/7 van with its side door open on a summer tyre call-out',
    readTime: '5 min read',
    date: '2026-08-05',
    published: '5 August 2026',
    category: 'Tyre Safety',
  },
  {
    title: 'Met Office Forecast: Mixed August Weather Means Drivers Should Check Their Tyres Now',
    desc: 'Sunshine, showers and rising temperatures all in the same month — why changeable weather makes this the right time for a tyre check.',
    href: '/guides/met-office-august-weather-check-your-tyres',
    image: '/images/mobile-tyre-fitting-manchester.webp',
    imageAlt: 'Grey Vauxhall Astra on a trolley jack in a Manchester car park with the One Stop Mobile Tyres van behind',
    readTime: '6 min read',
    date: '2026-08-04',
    published: '4 August 2026',
    category: 'Tyre Safety',
  },
  {
    title: 'Run-Flat vs Normal Tyres: What Drivers Need to Know Before Replacing Theirs',
    desc: 'The real difference between run-flat and normal tyres, whether you can mix them, and what it costs to switch — explained without the jargon.',
    href: '/guides/run-flat-vs-normal-tyres-manchester',
    image: '/images/mobile-tyre-fitting-service.webp',
    imageAlt: 'One Stop Mobile Tyres 24/7 van on a call-out to replace run-flat and standard tyres',
    readTime: '7 min read',
    date: '2026-07-23',
    published: '23 July 2026',
    category: 'Buying Guide',
  },
  {
    title: 'What to Do If You Get a Flat Tyre on the M60 (or Any Motorway)',
    desc: 'A step-by-step safety guide for motorway punctures and blowouts — where to stop, who to call, and how to get moving again without a tow truck.',
    href: '/guides/what-to-do-flat-tyre-m60-manchester-motorway',
    image: '/images/tyre-fitting-in-emergency.webp',
    imageAlt: 'One Stop Mobile Tyres 24/7 van with chevron markings arriving for an emergency flat tyre call-out',
    readTime: '9 min read',
    date: '2026-07-19',
    published: '19 July 2026',
    category: 'Safety Guide',
  },
  {
    title: 'How to Tell If Your Tyre Can Be Repaired or Needs Replacing',
    desc: 'A practical, safety-first checklist covering puncture location, size, tread depth and the warning signs that mean a tyre must be replaced.',
    href: '/guides/how-to-tell-if-your-tyre-can-be-repaired-or-needs-replacing',
    image: '/images/tyre-fitting-in-emergency.webp',
    imageAlt: 'One Stop Mobile Tyres 24/7 van parked up to assess a punctured tyre on site',
    readTime: '8 min read',
    date: '2026-07-19',
    published: '19 July 2026',
    category: 'Safety Guide',
  },
]

/** Today's date in the UK as yyyy-mm-dd. */
export function ukToday(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' })
}

/** A guide dated in the future is scheduled: hidden until that day starts in the UK. */
export function isPublished(date: string): boolean {
  return date <= ukToday()
}

/** Published guides, newest first. Call at request/render time, not at module level. */
export function getGuides(): GuideSummary[] {
  return GUIDES.filter((g) => isPublished(g.date)).sort((a, b) => b.date.localeCompare(a.date))
}

/** Every guide including scheduled ones, e.g. for building the sitemap. */
export function getAllGuides(): GuideSummary[] {
  return [...GUIDES]
}
