import type { Locale } from '@/lib/i18n'
import { PACKAGES, isLaunchActive } from '@/data/packages'
import { PackageCard } from '@/components/packages/PackageCard'
import { AccentRule } from '@/components/ui/AccentRule'
import { LinkButton } from '@/components/ui/Button'

/**
 * Homepage teaser for the legal packages: a short heading, three featured
 * package cards (the same `PackageCard` the /packages page uses, so prices,
 * the launch strike-through and the WhatsApp order link stay in one place),
 * and a clear button to the full list.
 */

// Featured on the homepage, in this order. A slug that is removed from the
// data file is simply skipped.
const FEATURED_SLUGS = ['real-estate-encyclopedia', 'startup-complete', 'clinic-owner'] as const

const copy = {
  ar: {
    eyebrow: 'جديد من المكتب',
    heading: 'باقات قانونية جاهزة لكل نشاط',
    body: 'عقود ونماذج جاهزة بصيغ Word و PDF، مُعدّة على القوانين المصرية السارية، وتُشترى كل باقة على حدة عبر واتساب.',
    launch: 'أسعار الإطلاق سارية حتى 31 ديسمبر.',
    all: (count: number) => `عرض كل الباقات (${count})`,
    arrow: '←',
  },
  en: {
    eyebrow: 'New from the firm',
    heading: 'Ready-made legal packages for every business',
    body: 'Contracts and forms in Word and PDF, prepared under the laws in force in Egypt. Each package is bought on its own, over WhatsApp.',
    launch: 'Launch prices run until December 31.',
    all: (count: number) => `See all packages (${count})`,
    arrow: '→',
  },
} as const

export function PackagesPreview({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const featured = FEATURED_SLUGS.map((slug) => PACKAGES.find((pkg) => pkg.slug === slug)).filter(
    (pkg): pkg is (typeof PACKAGES)[number] => Boolean(pkg),
  )
  if (featured.length === 0) return null

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <AccentRule className="mb-3" />
          <p className="text-xs font-semibold uppercase tracking-wide text-bronze-600">{t.eyebrow}</p>
          <h2 className="font-heading mt-2 text-2xl font-bold sm:text-3xl">{t.heading}</h2>
          <p className="mt-3 text-navy-900/80">{t.body}</p>
          {isLaunchActive() ? <p className="mt-2 text-sm font-semibold text-bronze-600">{t.launch}</p> : null}
        </div>
        {/* The wrapper, not the button, hides on phones: the button's own
            inline-flex can outrank `hidden` in Tailwind v4's output order. */}
        <div className="hidden shrink-0 sm:block">
          <LinkButton href={`/${locale}/packages`} variant="primary">
            {t.all(PACKAGES.length)} <span aria-hidden="true">{t.arrow}</span>
          </LinkButton>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {featured.map((pkg) => (
          <PackageCard key={pkg.slug} pkg={pkg} locale={locale} />
        ))}
      </div>

      {/* On phones the button sits under the cards, full width, so it is the
          next thing the thumb reaches after scrolling past them. */}
      <div className="mt-8 sm:hidden">
        <LinkButton href={`/${locale}/packages`} variant="primary" className="w-full">
          {t.all(PACKAGES.length)} <span aria-hidden="true">{t.arrow}</span>
        </LinkButton>
      </div>
    </div>
  )
}
