import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { isLocale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/structured-data'
import { PACKAGE_COVER_SIZES, packageCoverPath } from '@/lib/package-covers'
import { packageProductSchema } from '@/lib/package-schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { Section } from '@/components/ui/Section'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LinkButton } from '@/components/ui/Button'
import {
  PACKAGES,
  PAYMENT_PHONE,
  currentPriceEGP,
  getPackage,
  whatsappOrderUrl,
} from '@/data/packages'
import { formatPriceEGP, whatsappNotifyUrl } from '@/lib/packages-whatsapp'
import { packageCopy } from '@/components/packages/copy'
import { localizePackage } from '@/components/packages/localize'

// The launch price ends on LAUNCH_ENDS_AT. Regenerate hourly so the page
// switches to the base price without a redeploy.
export const revalidate = 3600

// Every package page is generated from the single data file — adding a
// package there adds its page here, with no other change.
export function generateStaticParams() {
  return PACKAGES.map((pkg) => ({ slug: pkg.slug }))
}

function truncate(text: string, max: number) {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max).trim()}…`
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params
  const locale = isLocale(rawLocale) ? rawLocale : 'ar'
  const pkg = getPackage(slug)
  if (!pkg) return {}
  const view = localizePackage(pkg, locale)
  return buildMetadata({
    locale,
    path: `/packages/${slug}`,
    title: view.title,
    description: truncate(view.tagline, 158),
  })
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale: rawLocale, slug } = await params
  const locale = isLocale(rawLocale) ? rawLocale : 'ar'
  const pkg = getPackage(slug)
  if (!pkg) notFound()

  const t = packageCopy[locale]
  const view = localizePackage(pkg, locale)
  const available = pkg.status === 'available' && pkg.priceEGP !== null
  const current = currentPriceEGP(pkg)
  const price = formatPriceEGP(current)
  const basePrice = current !== pkg.priceEGP ? formatPriceEGP(pkg.priceEGP) : null
  const orderHref = available ? whatsappOrderUrl(pkg) : whatsappNotifyUrl(pkg)

  const product = packageProductSchema(pkg, locale)

  const breadcrumbs = [
    { name: locale === 'ar' ? 'الرئيسية' : 'Home', url: `/${locale}` },
    { name: t.indexTitle, url: `/${locale}/packages` },
    { name: view.title, url: `/${locale}/packages/${pkg.slug}` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      {product ? <JsonLd data={product} /> : null}

      <Section tone="light" reveal={false}>
        <Breadcrumbs items={breadcrumbs} />

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge>{view.sectorLabel}</Badge>
          {available ? null : (
            <span className="inline-flex items-center rounded-full bg-bronze-100 px-3 py-1 text-xs font-medium text-bronze-600">
              {t.soon}
            </span>
          )}
        </div>

        <h1 className="font-heading mt-4 max-w-3xl text-3xl sm:text-4xl">{view.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-navy-900/80">{view.tagline}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            <div>
              <h2 className="font-heading text-xl">{t.audience}</h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-900/80">{view.audience}</p>
            </div>

            <div>
              <h2 className="font-heading text-xl">{t.contents}</h2>
              <ul className="mt-4 space-y-2.5">
                {view.contents.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy-900/80">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xl">{available ? t.howToBuy : t.availability}</h2>
              {available && price ? (
                <>
                  <ol className="mt-4 space-y-4">
                    {t.steps(price).map((step, index) => (
                      <li key={step} className="flex gap-4 border-t border-navy-900/10 pt-4 first:border-0 first:pt-0">
                        <span className="font-heading shrink-0 text-lg text-bronze-500 tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm leading-relaxed text-navy-900/80">{step}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-5 text-sm text-navy-900/80">
                    {t.payPhoneLabel}:{' '}
                    <span dir="ltr" className="font-semibold tabular-nums text-navy-950">
                      {PAYMENT_PHONE}
                    </span>
                  </p>
                </>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-navy-900/80">{t.soonSteps}</p>
              )}
            </div>

            {available ? (
              <div id="refund-policy">
                <h2 className="font-heading text-xl">{t.refundTitle}</h2>
                <ul className="mt-4 space-y-2.5">
                  {t.refundPolicy.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-navy-900/80">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          {/* On a phone the price/CTA card comes first, right under the
              tagline; from lg it sits in its own column, like the other
              inner pages. */}
          <aside className="order-first space-y-5 lg:order-none">
            <Card>
              <Image
                src={packageCoverPath(pkg.slug, locale, '4x3')}
                alt={t.coverAlt(view.title)}
                {...PACKAGE_COVER_SIZES['4x3']}
                sizes="(min-width: 1024px) 320px, 100vw"
                loading="eager"
                className="mb-6 h-auto w-full rounded-lg border border-navy-900/10"
              />
              {available && price && basePrice ? (
                <p className="mb-2 text-xs font-semibold text-bronze-600">{t.launchLabel}</p>
              ) : null}
              {available && price ? (
                <p className="flex items-baseline gap-1.5 text-navy-950">
                  <span className="text-3xl font-bold tabular-nums">{price}</span>
                  <span className="text-sm font-medium text-navy-900/70">{t.currency}</span>
                  {basePrice ? (
                    <span className="ms-2 text-sm text-navy-900/50 line-through tabular-nums">{basePrice}</span>
                  ) : null}
                </p>
              ) : (
                <p className="text-sm font-semibold text-bronze-600">{t.soonPrice}</p>
              )}

              <dl className="mt-5 space-y-3 border-t border-navy-900/10 pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-navy-900/70">{t.formats}</dt>
                  <dd className="text-end font-medium text-navy-950">{pkg.formats.join(' · ')}</dd>
                </div>
                {pkg.pagesCount === null ? null : (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-navy-900/70">{t.pages}</dt>
                    <dd className="text-end font-medium text-navy-950 tabular-nums">
                      {pkg.pagesCount} {t.pagesUnit}
                    </dd>
                  </div>
                )}
                {view.bonus === null ? null : (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="shrink-0 text-navy-900/70">{t.bonus}</dt>
                    <dd className="text-end font-medium text-navy-950">{view.bonus}</dd>
                  </div>
                )}
              </dl>

              <LinkButton
                href={orderHref}
                variant="primary"
                className="mt-6 w-full"
                target="_blank"
                rel="noopener noreferrer"
              >
                {available ? t.buy : t.notify}
              </LinkButton>

              <Link
                href={`/${locale}/packages`}
                className="mt-4 block text-center text-sm font-medium text-cyan-600 hover:underline"
              >
                {t.backToAll}
              </Link>
            </Card>
          </aside>
        </div>

        <p className="mt-12 max-w-3xl border-t border-navy-900/10 pt-6 text-xs leading-relaxed text-navy-900/60">
          {t.legalNote}
        </p>
      </Section>
    </>
  )
}
