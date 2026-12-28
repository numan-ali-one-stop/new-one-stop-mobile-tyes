/** Single sources of truth for business NAP and trust-signal copy, used site-wide. */

export const BUSINESS_NAME = 'One Stop Mobile Tyres 24/7'
export const PHONE = '07759 708 646'
export const PHONE_TEL = '+447759708646'
export const PHONE_2 = '0161 399 5851'
export const PHONE_2_TEL = '01613995851'
export const EMAIL = 'info@onestoptyres247.co.uk'
export const ADDRESS = 'Alliance Mill, Willow St, Oldham OL1 3QH, United Kingdom'
/** Google Business Profile pin for the address above — reused everywhere the address is clickable. */
export const MAPS_URL = 'https://maps.app.goo.gl/tqGMogzsNNn8EXjH8'
export const RESPONSE_TIME = '20–30 minutes'
/** Google reviews page — every rating badge on the site links here. */
export const GOOGLE_REVIEWS_URL = 'https://g.page/r/CXV5aVUj79tOEBM/review'
export const RATING = '5.0'
export const REVIEW_COUNT = '1,300+'
/** 24 Hour Emergency Tyres landing page (URL kept as-is because Google Ads already points at it). */
export const ADS_LANDING_PATH = '/emergency-mobile-tyre-fitting'
export const MOBILE_TYRE_REPLACEMENT_PATH = '/mobile-tyre-replacement'
export const MOTORWAY_TYRE_REPLACEMENT_PATH = '/motorway-tyre-replacement'
/** Google Ads / SEO landing pages (components/AdsLandingPage.tsx): they bring their own header and
 *  footer, so the site's Header and Footer hide on these paths. */
export const ADS_LANDING_PATHS = [ADS_LANDING_PATH, MOBILE_TYRE_REPLACEMENT_PATH, MOTORWAY_TYRE_REPLACEMENT_PATH]

/** Official social media profiles — shown in the footer and listed in the schema sameAs. */
export const SOCIAL_LINKS = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/onestoptyres247/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/onestoptyres247/' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@onestoptyres247' },
] as const
