import type { Locale } from '@/lib/i18n'

/**
 * Package cover images, used by the Product structured data on the package
 * pages. One file per package, locale and aspect ratio, in
 * `public/package-covers/`, produced by `scripts/generate-package-covers.ts`
 * from the package data itself — run it after adding or renaming a package
 * (tests/unit/package-schema.test.ts fails while a cover is missing).
 *
 * The three ratios and the minimum of 50K pixels come from Google's merchant
 * listing documentation:
 * https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
 */
export const PACKAGE_COVER_SIZES = {
  '1x1': { width: 1200, height: 1200 },
  '4x3': { width: 1200, height: 900 },
  '16x9': { width: 1200, height: 675 },
} as const

export type PackageCoverRatio = keyof typeof PACKAGE_COVER_SIZES

export const PACKAGE_COVER_RATIOS = Object.keys(PACKAGE_COVER_SIZES) as PackageCoverRatio[]

export function packageCoverPath(slug: string, locale: Locale, ratio: PackageCoverRatio): string {
  return `/package-covers/${slug}-${locale}-${ratio}.webp`
}
