import type { Locale } from '@/lib/i18n'
import type { LegalPackage } from '@/data/packages'
import { packagesEn, sectorLabelsEn } from '@/components/packages/copy-en'

/** A package as it should read on the page — Arabic data as supplied, or the
 *  English display text for `/en`. Identifiers, prices, formats and the
 *  WhatsApp links always come from the data file itself. */
export function localizePackage(pkg: LegalPackage, locale: Locale): LegalPackage {
  if (locale === 'ar') return pkg
  const translation = packagesEn[pkg.slug]
  const sectorLabel = sectorLabelsEn[pkg.sector] ?? pkg.sectorLabel
  if (!translation) return { ...pkg, sectorLabel }
  return { ...pkg, ...translation, sectorLabel }
}

export function localizeSectorLabel(sectorKey: string, fallback: string, locale: Locale): string {
  if (locale === 'ar') return fallback
  return sectorLabelsEn[sectorKey] ?? fallback
}
