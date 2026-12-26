import Link from 'next/link'
import type { Locale } from '@/lib/i18n'
import { currentPriceEGP, whatsappOrderUrl, type LegalPackage } from '@/data/packages'
import { formatPriceEGP, whatsappNotifyUrl } from '@/lib/packages-whatsapp'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LinkButton } from '@/components/ui/Button'
import { packageCopy } from '@/components/packages/copy'
import { localizePackage } from '@/components/packages/localize'

/**
 * One package card in a sector's grid — the same white rounded `Card` the
 * practice-area and industry grids use, with the sector in the existing
 * `Badge` and the "coming soon" state in the site's bronze accent instead of
 * a new colour.
 *
 * `wide` is set when the sector holds a single package, whose card then fills
 * the whole row; laying that card out side-by-side keeps the extra width
 * carrying content instead of leaving half the card blank.
 */
export function PackageCard({
  pkg,
  locale,
  wide = false,
}: {
  pkg: LegalPackage
  locale: Locale
  wide?: boolean
}) {
  const t = packageCopy[locale]
  // Display text only: the order/notify WhatsApp links are built from `pkg`,
  // so the message the office receives stays in Arabic.
  const view = localizePackage(pkg, locale)
  const available = pkg.status === 'available' && pkg.priceEGP !== null
  const current = currentPriceEGP(pkg)
  const price = formatPriceEGP(current)
  const basePrice = current !== pkg.priceEGP ? formatPriceEGP(pkg.priceEGP) : null

  return (
    <Card className={`flex h-full flex-col ${wide ? 'lg:flex-row lg:items-end lg:gap-10' : ''}`}>
      <div className="min-w-0 lg:flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{view.sectorLabel}</Badge>
          {available ? null : (
            <span className="inline-flex items-center rounded-full bg-bronze-100 px-3 py-1 text-xs font-medium text-bronze-600">
              {t.soon}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-base font-semibold text-navy-950">
          <Link href={`/${locale}/packages/${pkg.slug}`} className="hover:text-cyan-600">
            {view.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-navy-900/75">{view.tagline}</p>

        <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-navy-900/70">
          <div className="flex items-center gap-1.5">
            <dt>{t.formats}:</dt>
            <dd className="font-medium text-navy-900">{pkg.formats.join(' · ')}</dd>
          </div>
          {pkg.pagesCount === null ? null : (
            <div className="flex items-center gap-1.5">
              <dt>{t.pages}:</dt>
              <dd className="font-medium text-navy-900">
                {pkg.pagesCount} {t.pagesUnit}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className={`mt-auto pt-6 ${wide ? 'lg:mt-0 lg:shrink-0 lg:pt-0 lg:text-end' : ''}`}>
        {available && price && basePrice ? (
          <p className="mb-2 text-xs font-semibold text-bronze-600">{t.launchLabel}</p>
        ) : null}
        {available && price ? (
          <p className="flex items-baseline gap-1.5 text-navy-950">
            <span className="text-2xl font-bold tabular-nums">{price}</span>
            <span className="text-sm font-medium text-navy-900/70">{t.currency}</span>
            {basePrice ? (
              <span className="ms-2 text-sm text-navy-900/50 line-through tabular-nums">{basePrice}</span>
            ) : null}
          </p>
        ) : (
          <p className="text-sm font-semibold text-bronze-600">{t.soonPrice}</p>
        )}

        <div className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 ${wide ? 'lg:justify-end' : ''}`}>
          <LinkButton
            href={available ? whatsappOrderUrl(pkg) : whatsappNotifyUrl(pkg)}
            variant="primary"
            className="text-[13px]"
            target="_blank"
            rel="noopener noreferrer"
          >
            {available ? t.buy : t.notify}
          </LinkButton>
          <Link href={`/${locale}/packages/${pkg.slug}`} className="text-sm font-medium text-cyan-600 hover:underline">
            {t.details}
          </Link>
        </div>
      </div>
    </Card>
  )
}
