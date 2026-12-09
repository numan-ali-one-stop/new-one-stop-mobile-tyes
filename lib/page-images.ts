/**
 * Real, geotagged photos per page, listed in the image sitemap (app/sitemap.ts) so Google finds
 * the original files, which carry the EXIF/IPTC location and credit, not only the /_next/image copies.
 * Add a page here when you give it its own photo. Shared images used on hundreds of pages are left out on purpose.
 */
export const PAGE_IMAGES: Record<string, string[]> = {
  '/': ['/images/bmw-ix-tyre-change-driveway.jpg', '/images/front-wheel-removed-driveway.jpg', '/images/front-wheel-removed-street.jpg', '/images/night-callout-driveway.jpg', '/images/night-tyre-change-car-park.jpg', '/images/professional-tyre-services-and-replacement-across-greater-manchester.jpg', '/images/rear-wheel-removed-street.jpg', '/images/suv-tyre-change-driveway.jpg', '/images/tyre-change-home-driveway.jpg', '/images/tyre-fitting-home-patio.jpg', '/images/wheel-change-car-park.jpg'],
  '/about': ['/images/meet-the-team-providing-reliable-mobile-tyre-services-across-greater-manchester.jpg'],
  '/home-tyre-fitting': ['/images/convenient-home-tyre-replacement-for-cars-carried-out-by-professional-mobile-tyre-fitters.jpg', '/images/professional-home-tyre-fitting-that-comes-directly-to-your-location.jpg'],
  '/jump-start': ['/images/professional-car-battery-jump-start-service-at-your-location.jpg', '/images/reliable-car-battery-jump-starter-assistance-when-your-vehicle-will-not-start.jpg'],
  '/locking-nut-removal': ['/images/fast-assistance-for-lost-or-damaged-locking-wheel-nut-keys-at-your-location.jpg', '/images/professional-locking-wheel-nut-removal-carried-out-at-your-location.jpg'],
  '/mobile-tyre-fitting': ['/images/mobile-tyre-fitting-for-cars-suvs-and-vans-at-your-location.jpg'],
  '/mobile-tyre-fitting-ainsworth': ['/images/mobile-tyre-fitting-ainsworth.jpg'],
  '/mobile-tyre-fitting-birtle': ['/images/mobile-tyre-fitting-birtle.jpg'],
  '/mobile-tyre-fitting-bury': ['/images/mobile-tyre-fitting-bury.jpg'],
  '/mobile-tyre-fitting-chadderton': ['/images/tesla-model-x-night-tyre-change.jpg'],
  '/mobile-tyre-fitting-edenfield': ['/images/mobile-tyre-fitting-edenfield.jpg'],
  '/mobile-tyre-fitting-failsworth': ['/images/seat-ibiza-roadside-tyre-change.jpg'],
  '/mobile-tyre-fitting-fishpool': ['/images/mobile-tyre-fitting-fishpool.jpg'],
  '/mobile-tyre-fitting-golborne': ['/images/mobile-tyre-fitting-van-golborne.jpg'],
  '/mobile-tyre-fitting-greenmount': ['/images/mobile-tyre-fitting-greenmount.jpg'],
  '/mobile-tyre-fitting-heap-bridge': ['/images/mobile-tyre-fitting-heap-bridge.jpg'],
  '/mobile-tyre-fitting-holcombe': ['/images/mobile-tyre-fitting-holcombe.jpg'],
  '/mobile-tyre-fitting-prestwich': ['/images/mobile-tyre-fitting-prestwich.jpg'],
  '/mobile-tyre-fitting-radcliffe': ['/images/mobile-tyre-fitting-radcliffe.jpg'],
  '/mobile-tyre-fitting-ramsbottom': ['/images/mobile-tyre-fitting-ramsbottom.jpg'],
  '/mobile-tyre-fitting-royton': ['/images/land-rover-discovery-sport-call-out.jpg'],
  '/mobile-tyre-fitting-saddleworth': ['/images/mobile-tyre-van-motorhome-call-out.jpg'],
  '/mobile-tyre-fitting-shaw-and-crompton': ['/images/tesla-model-3-driveway-tyre-change.jpg'],
  '/mobile-tyre-fitting-simister': ['/images/mobile-tyre-fitting-simister.jpg'],
  '/mobile-tyre-fitting-summerseat': ['/images/mobile-tyre-fitting-summerseat.jpg'],
  '/mobile-tyre-fitting-tottington': ['/images/mobile-tyre-fitting-tottington.jpg'],
  '/mobile-tyre-fitting-unsworth': ['/images/mobile-tyre-fitting-unsworth.jpg'],
  '/mobile-tyre-fitting-whitefield': ['/images/mobile-tyre-fitting-whitefield.jpg'],
  '/mobile-tyre-repair': ['/images/mobile-tyre-puncture-repair-that-comes-directly-to-you-when-you-need-help.jpg', '/images/safe-and-professional-car-tyre-puncture-repair-at-your-location.jpg'],
  '/roadside-assistance': ['/images/emergency-roadside-assistance-when-you-need-fast-help-on-the-road.jpg', '/images/professional-roadside-assistance-wherever-you-need-help-across-greater-manchester.jpg'],
  '/tpms-reset': ['/images/professional-tpms-reset-and-sensor-services-carried-out-at-your-location.jpg'],
}
