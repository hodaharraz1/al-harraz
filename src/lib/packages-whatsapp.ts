import { PAYMENT_PHONE, type LegalPackage } from '@/data/packages'

/**
 * Buying links for the legal packages section.
 *
 * The order link itself (`whatsappOrderUrl`) lives in `src/data/packages.ts`
 * next to the package data, so the whole catalogue — including the WhatsApp
 * message that goes out with an order — stays editable in one file. This
 * module only holds the pieces that are not part of that data file: the
 * "notify me" link for packages that aren't released yet, and price display.
 *
 * `PAYMENT_PHONE` (01142680064) is the number that receives InstaPay /
 * wallet transfers and the transfer receipt. It is deliberately separate
 * from the office's public number in `site-config.ts` (01005029501), which
 * stays the contact number everywhere else on the site.
 */

export const whatsappNotifyUrl = (pkg: LegalPackage) =>
  `https://wa.me/2${PAYMENT_PHONE}?text=${encodeURIComponent(
    `السلام عليكم، أريد إشعاراً عند نزول ${pkg.title}.`,
  )}`

/** "1999" → "1,999"; null (price not announced yet) stays null. */
export const formatPriceEGP = (price: number | null) => (price === null ? null : price.toLocaleString('en-US'))
