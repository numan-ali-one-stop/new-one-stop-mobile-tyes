import Image from 'next/image'

/** Genuine call-out photos from completed jobs (not stock imagery), shown as proof of real work. */
const JOBS: { src: string; alt: string }[] = [
  { src: '/images/tyre-change-home-driveway.jpg', alt: 'Green Audi S3 with its rear wheel off for a tyre change on a customer’s block-paved driveway' },
  { src: '/images/front-wheel-removed-driveway.jpg', alt: 'Black electric saloon with its front wheel removed for a tyre change on a home driveway' },
  { src: '/images/night-tyre-change-car-park.jpg', alt: 'Yellow Mercedes-AMG hatchback with its front wheel off during a night-time tyre change in a car park' },
  { src: '/images/suv-tyre-change-driveway.jpg', alt: 'Grey BMW SUV raised on a trolley jack on a driveway for a tyre change' },
  { src: '/images/wheel-change-car-park.jpg', alt: 'Blue Audi RS6 Avant raised on a trolley jack for a wheel change in a yard' },
  { src: '/images/bmw-ix-tyre-change-driveway.jpg', alt: 'Black BMW iX on a trolley jack on a driveway with the One Stop Mobile Tyres van parked behind' },
  { src: '/images/rear-wheel-removed-street.jpg', alt: 'Grey Audi S1 with its rear wheel removed at the kerb for a roadside tyre repair' },
  { src: '/images/front-wheel-removed-street.jpg', alt: 'Black Audi A3 with its front wheel removed for a street-side tyre change' },
  { src: '/images/night-callout-driveway.jpg', alt: 'Car raised on a jack on a driveway during a night-time tyre call-out' },
  { src: '/images/tyre-fitting-home-patio.jpg', alt: 'Black Mini Clubman jacked up on a garden patio for a tyre fitting at home' },
]

export default function RealJobsGallery() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-[#b70011] font-bold uppercase tracking-widest text-sm mb-3 block">Real Jobs, Real Customers</span>
          <h2
            className="text-2xl sm:text-4xl text-[#0f172a] mb-5 leading-tight font-bold"
            style={{ fontFamily: 'var(--font-work-sans)' }}
          >
            Our Technicians, On The Job
          </h2>
          <p className="text-slate-600 leading-relaxed text-base sm:text-lg max-w-2xl mx-auto">
            No stock photos — these are genuine call-outs from our own vans, day and night, at driveways, homes and car parks across Greater Manchester. Number plates are blurred for our customers&apos; privacy.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {JOBS.map((job) => (
            <div key={job.src} className="relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={job.src}
                alt={job.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
