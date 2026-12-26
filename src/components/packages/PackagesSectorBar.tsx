import type { Locale } from '@/lib/i18n'
import { SECTORS } from '@/data/packages'
import { packageCopy } from '@/components/packages/copy'
import { localizeSectorLabel } from '@/components/packages/localize'

/**
 * The sector strip under the packages hero: one pill per sector, linking to
 * that sector's section on the same page. Scrolls horizontally on a phone
 * (the strip itself, never the page) and wraps into a row on wider screens.
 * Logical properties only, so it mirrors correctly under `dir="rtl"`.
 */
export function PackagesSectorBar({ locale }: { locale: Locale }) {
  const t = packageCopy[locale]

  return (
    <nav aria-label={t.sectorNavAria} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:overflow-visible sm:px-0">
      <ul className="flex w-max items-center gap-2 sm:w-auto sm:flex-wrap">
        {SECTORS.map((sector) => (
          <li key={sector.key}>
            <a
              href={`#sector-${sector.key}`}
              className="inline-flex min-h-11 items-center rounded-full border border-navy-900/15 bg-white px-4 text-sm font-medium text-navy-900 transition-colors hover:border-cyan-600 hover:text-cyan-600"
            >
              {localizeSectorLabel(sector.key, sector.label, locale)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
