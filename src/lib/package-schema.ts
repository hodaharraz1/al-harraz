import type { Locale } from '@/lib/i18n'
import { siteConfig } from '@/lib/site-config'
import { LAUNCH_ENDS_AT, currentPriceEGP, type LegalPackage } from '@/data/packages'
import { localizePackage } from '@/components/packages/localize'
import { PACKAGE_COVER_RATIOS, packageCoverPath } from '@/lib/package-covers'

/**
 * Product structured data for a package that can actually be bought, or null
 * for one that can't (no announced price yet).
 *
 * Only facts shown on the page go in here. Ratings, reviews, shipping and
 * return terms are deliberately absent: Google lists them as recommended,
 * not required, and the site publishes none for these packages.
 */
export function packageProductSchema(pkg: LegalPackage, locale: Locale, now: Date = new Date()) {
  const price = currentPriceEGP(pkg, now)
  if (pkg.status !== 'available' || pkg.priceEGP === null || !price) return null

  const view = localizePackage(pkg, locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: view.title,
    description: view.tagline,
    image: PACKAGE_COVER_RATIOS.map((ratio) => `${siteConfig.siteUrl}${packageCoverPath(pkg.slug, locale, ratio)}`),
    category: view.sectorLabel,
    brand: {
      '@type': 'Brand',
      name: locale === 'ar' ? siteConfig.legalNameAr : siteConfig.legalNameEn,
    },
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: 'EGP',
      // Only the launch price has an end date; the base price has none.
      ...(price !== pkg.priceEGP ? { priceValidUntil: LAUNCH_ENDS_AT } : {}),
      availability: 'https://schema.org/InStock',
      url: `${siteConfig.siteUrl}/${locale}/packages/${pkg.slug}`,
    },
  }
}
