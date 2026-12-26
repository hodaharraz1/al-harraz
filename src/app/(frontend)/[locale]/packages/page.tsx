import type { Metadata } from 'next'
import { isLocale } from '@/lib/i18n'
import { buildMetadata } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/structured-data'
import { JsonLd } from '@/components/seo/JsonLd'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { AccentRule } from '@/components/ui/AccentRule'
import { PACKAGES, SECTORS } from '@/data/packages'
import { PackageCard } from '@/components/packages/PackageCard'
import { PackagesSectorBar } from '@/components/packages/PackagesSectorBar'
import { packageCopy } from '@/components/packages/copy'
import { localizeSectorLabel } from '@/components/packages/localize'

// Hourly regeneration so card prices switch from launch to base price
// after LAUNCH_ENDS_AT without a redeploy.
export const revalidate = 3600

const copy = {
  ar: {
    description:
      'باقات قانونية جاهزة من مكتب آل حراز: عقود ونماذج بصيغ Word و PDF لكل قطاع، تُشترى كل باقة على حدة عبر واتساب.',
  },
  en: {
    description:
      'Ready-made legal packages from Al Harraz Law Firm: contracts and forms in Word and PDF for each sector, bought one package at a time over WhatsApp.',
  },
} as const

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params
  const locale = isLocale(rawLocale) ? rawLocale : 'ar'
  const t = packageCopy[locale]
  return buildMetadata({ locale, path: '/packages', title: t.indexTitle, description: copy[locale].description })
}

export default async function PackagesIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params
  const locale = isLocale(rawLocale) ? rawLocale : 'ar'
  const t = packageCopy[locale]
  const breadcrumbs = [
    { name: locale === 'ar' ? 'الرئيسية' : 'Home', url: `/${locale}` },
    { name: t.indexTitle, url: `/${locale}/packages` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <Section tone="light" reveal={false}>
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-5">
          <AccentRule />
        </div>
        <h1 className="font-heading mt-4 max-w-3xl text-3xl sm:text-4xl">{t.heroTitle}</h1>
        <p className="mt-4 max-w-2xl text-navy-900/80">{t.heroBody}</p>
        {t.docsNote ? <p className="mt-2 text-sm text-navy-900/60">{t.docsNote}</p> : null}
        <div className="mt-8">
          <PackagesSectorBar locale={locale} />
        </div>
      </Section>

      {/* Sector cards use auto-fit, not a fixed 3-up grid: one package fills
          the row instead of sitting in a third of it with two empty columns,
          and two or three packages share the row evenly. */}
      {SECTORS.map((sector, index) => {
        const items = PACKAGES.filter((pkg) => pkg.sector === sector.key)
        return (
          <Section
            key={sector.key}
            id={`sector-${sector.key}`}
            tone={index % 2 === 0 ? 'neutral' : 'light'}
            className="scroll-mt-20"
          >
            <AccentRule className="mb-3" />
            <h2 className="font-heading text-2xl sm:text-3xl">{localizeSectorLabel(sector.key, sector.label, locale)}</h2>
            {items.length === 0 ? (
              <p className="mt-4 text-sm text-navy-900/70">{t.emptySector}</p>
            ) : (
              <div className="mt-8 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
                {items.map((pkg) => (
                  <PackageCard key={pkg.slug} pkg={pkg} locale={locale} wide={items.length === 1} />
                ))}
              </div>
            )}
          </Section>
        )
      })}

      <div className="border-t border-navy-900/10 bg-neutral-100 py-10">
        <Container>
          <p className="max-w-3xl text-xs leading-relaxed text-navy-900/60">{t.indexLegalNote}</p>
        </Container>
      </div>
    </>
  )
}
