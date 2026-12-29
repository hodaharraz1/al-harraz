import type { Locale } from '@/lib/i18n'
import { siteConfig } from '@/lib/site-config'
import { LAUNCH_ENDS_AT, currentPriceEGP, type LegalPackage } from '@/data/packages'
import { localizePackage, localizeSectorLabel } from '@/components/packages/localize'
import { PACKAGE_COVER_RATIOS, packageCoverPath } from '@/lib/package-covers'

/**
 * Product structured data for a package that can actually be bought, or null
 * for one that can't (no announced price yet).
 *
 * Only facts shown on the page go in here. Ratings, reviews and shipping are
 * deliberately absent: Google lists them as recommended, not required, and
 * the site has none for these packages.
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
    // English on both locales: Google's Rich Results Test rejects an
    // Arabic-script category with "Invalid value in field category".
    category: localizeSectorLabel(pkg.sector, pkg.sectorLabel, 'en'),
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
      // `refundPolicy` in src/components/packages/copy.ts: no returns once the
      // files are sent. Its remedy for defective files is a legal right on top
      // of this, which the schema has no category for.
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'EG',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      },
    },
  }
}
