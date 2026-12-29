import path from 'node:path'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { LAUNCH_ENDS_AT, PACKAGES } from '@/data/packages'
import { localizePackage } from '@/components/packages/localize'
import { locales } from '@/lib/i18n'
import { siteConfig } from '@/lib/site-config'
import { PACKAGE_COVER_RATIOS, PACKAGE_COVER_SIZES, packageCoverPath } from '@/lib/package-covers'
import { packageProductSchema } from '@/lib/package-schema'

const DURING_LAUNCH = new Date(new Date(LAUNCH_ENDS_AT).getTime() - 1000)
const AFTER_LAUNCH = new Date(new Date(LAUNCH_ENDS_AT).getTime() + 1000)
const pages = PACKAGES.flatMap((pkg) => locales.map((locale) => ({ pkg, locale, name: `${locale}/${pkg.slug}` })))

describe('packageProductSchema', () => {
  it.each(pages)('$name has the properties Google requires for a merchant listing', ({ pkg, locale }) => {
    const schema = packageProductSchema(pkg, locale, DURING_LAUNCH)!
    const view = localizePackage(pkg, locale)
    expect(schema['@type']).toBe('Product')
    expect(schema.name).toBe(view.title)
    expect(schema.description).toBe(view.tagline)
    // Google rejects an Arabic-script category.
    expect(schema.category).toMatch(/^[\p{Script=Latin}&\- ]+$/u)
    expect(schema.brand['@type']).toBe('Brand')
    expect(schema.image).toHaveLength(PACKAGE_COVER_RATIOS.length)
    expect(schema.offers).toMatchObject({
      '@type': 'Offer',
      price: pkg.launchPriceEGP ?? pkg.priceEGP,
      priceCurrency: 'EGP',
      availability: 'https://schema.org/InStock',
      url: `${siteConfig.siteUrl}/${locale}/packages/${pkg.slug}`,
      hasMerchantReturnPolicy: { applicableCountry: 'EG' },
    })
    expect(schema.offers.price).toBeGreaterThan(0)
  })

  it('gives the launch price an end date and returns to the undated base price afterwards', () => {
    for (const pkg of PACKAGES.filter((p) => p.launchPriceEGP)) {
      expect(packageProductSchema(pkg, 'ar', DURING_LAUNCH)!.offers).toMatchObject({
        price: pkg.launchPriceEGP,
        priceValidUntil: LAUNCH_ENDS_AT,
      })
      const after = packageProductSchema(pkg, 'ar', AFTER_LAUNCH)!.offers
      expect(after.price).toBe(pkg.priceEGP)
      expect(after).not.toHaveProperty('priceValidUntil')
    }
  })

  it('emits nothing for a package that cannot be bought yet', () => {
    const [pkg] = PACKAGES
    expect(packageProductSchema({ ...pkg!, status: 'soon' }, 'ar')).toBeNull()
    expect(packageProductSchema({ ...pkg!, priceEGP: null, launchPriceEGP: null }, 'ar')).toBeNull()
  })

  it('never claims ratings, reviews or shipping terms the site does not have', () => {
    for (const { pkg, locale } of pages) {
      const json = JSON.stringify(packageProductSchema(pkg, locale))
      expect(json).not.toMatch(/aggregateRating|"review"|shippingDetails/)
    }
  })
})

describe('package covers', () => {
  it.each(pages)('$name has a cover in every ratio', async ({ pkg, locale }) => {
    for (const ratio of PACKAGE_COVER_RATIOS) {
      const file = path.resolve(__dirname, `../../public${packageCoverPath(pkg.slug, locale, ratio)}`)
      const { width, height, format } = await sharp(file).metadata()
      expect({ width, height, format }).toEqual({ ...PACKAGE_COVER_SIZES[ratio], format: 'webp' })
    }
  })
})
