import type { Locale } from '@/lib/i18n'
import { PAYMENT_PHONE } from '@/data/packages'

/**
 * All UI wording for the packages section, in both site locales, in one
 * place — the package data itself (titles, contents, prices) comes from
 * `src/data/packages.ts` and is Arabic, since the documents being sold are
 * Arabic legal templates.
 */
export const packageCopy = {
  ar: {
    navLabel: 'الباقات',
    indexTitle: 'الباقات القانونية',
    heroTitle: 'باقات عقود ونماذج قانونية جاهزة لكل نشاط من مكتب آل حراز',
    heroBody:
      'باقات جاهزة للتحميل، مُعدّة على القوانين المصرية السارية، وتُشترى كل باقة على حدة عبر واتساب. اختر القطاع من الشريط أدناه للوصول إلى باقاتك.',
    docsNote: '',
    sectorsLabel: 'قطاعات الباقات',
    sectorNavAria: 'الانتقال إلى قطاع',
    emptySector: 'لا توجد باقات في هذا القطاع حتى الآن.',
    soon: 'قريباً',
    soonPrice: 'السعر يُعلن عند نزول الباقة',
    buy: 'اشترِ الآن',
    notify: 'بلّغني لما تنزل',
    details: 'التفاصيل',
    currency: 'جنيه',
    launchLabel: 'سعر الإطلاق لحد 31 ديسمبر',
    formats: 'الصيغ',
    pages: 'عدد الصفحات',
    pagesUnit: 'صفحة',
    bonus: 'الهدية',
    audience: 'لمين الباقة',
    contents: 'المحتويات',
    price: 'السعر',
    howToBuy: 'خطوات الشراء',
    availability: 'التوفر',
    payPhoneLabel: 'رقم التحويل (إنستاباي / محفظة إلكترونية)',
    orderWhatsapp: 'اطلب على واتساب',
    backToAll: 'كل الباقات',
    legalNote:
      'النماذج والعقود المعروضة قوالب جاهزة للتعديل، وليست استشارة قانونية لحالة بعينها؛ راجعها مع محامٍ قبل استخدامها في واقعة محددة.',
    indexLegalNote:
      'الباقات قوالب قانونية جاهزة للتعديل تُشترى باقة باقة، وليست استشارة قانونية لحالة بعينها. للاستشارة في واقعة محددة، احجز استشارة مع المكتب.',
    steps: (price: string) => [
      `حوّل ${price} جنيه بإنستاباي أو محفظة إلكترونية على ${PAYMENT_PHONE}.`,
      `ابعت صورة التحويل على واتساب لنفس الرقم ${PAYMENT_PHONE}.`,
      'الملفات توصلك على واتساب.',
    ],
    coverAlt: (title: string) => `غلاف ${title}`,
    refundTitle: 'سياسة الاسترداد',
    // Terms follow Consumer Protection Law 181/2018, arts. 17, 21, 40 and 41.
    // The schema in src/lib/package-schema.ts states the same policy — change
    // both together.
    refundPolicy: [
      'قبل إرسال الملفات: يحق للعميل العدول عن الشراء واسترداد كامل المبلغ دون إبداء أسباب.',
      'بعد إرسال الملفات: لا يجوز العدول عن الشراء ولا استرداد المبلغ لمجرد تغيير الرأي، لأن الباقة ملفات رقمية قابلة للنسخ يتعذر ردها بطبيعتها.',
      'إذا وُجد بالملفات عيب أو جاءت غير مطابقة للوصف المعروض في هذه الصفحة: يحق للعميل خلال 30 يومًا من تاريخ الاستلام طلب استبدالها أو استرداد كامل المبلغ دون أي تكلفة.',
      `تُقدَّم الطلبات عبر واتساب على الرقم ${PAYMENT_PHONE}، ويُرد المبلغ بذات طريقة الدفع خلال 7 أيام من تاريخ العدول أو من تاريخ رد الملفات المعيبة.`,
      'لا تخل هذه السياسة بأي حق أفضل يقرره للمستهلك قانون حماية المستهلك رقم 181 لسنة 2018.',
    ],
    soonSteps: 'الباقة لسه ما نزلتش. اضغط «بلّغني لما تنزل» وهنبعتلك أول ما تتاح.',
  },
  en: {
    navLabel: 'Packages',
    indexTitle: 'Legal Packages',
    heroTitle: 'Ready-made legal contract and form packages for every business, from Al Harraz',
    heroBody:
      'Downloadable packages prepared under the laws currently in force in Egypt. Each package is bought on its own, over WhatsApp. Pick a sector below to see its packages.',
    docsNote: 'The documents themselves are in Arabic.',
    sectorsLabel: 'Package sectors',
    sectorNavAria: 'Jump to a sector',
    emptySector: 'No packages in this sector yet.',
    soon: 'Coming soon',
    soonPrice: 'Price announced when the package is released',
    buy: 'Buy now',
    notify: 'Notify me when it is out',
    details: 'Details',
    currency: 'EGP',
    launchLabel: 'Launch price until 31 December',
    formats: 'Formats',
    pages: 'Pages',
    pagesUnit: 'pages',
    bonus: 'Included extra',
    audience: 'Who it is for',
    contents: 'Contents',
    price: 'Price',
    howToBuy: 'How to buy',
    availability: 'Availability',
    payPhoneLabel: 'Transfer number (InstaPay / e-wallet)',
    orderWhatsapp: 'Order on WhatsApp',
    backToAll: 'All packages',
    legalNote:
      'The forms and contracts offered are ready-to-edit templates, not legal advice on any particular matter; have them reviewed by a lawyer before using them in a specific case.',
    indexLegalNote:
      'The packages are ready-to-edit legal templates bought one package at a time; they are not legal advice on a particular matter. For advice on a specific case, book a consultation with the firm.',
    steps: (price: string) => [
      `Transfer ${price} EGP by InstaPay or e-wallet to ${PAYMENT_PHONE}.`,
      `Send the transfer receipt on WhatsApp to the same number, ${PAYMENT_PHONE}.`,
      'The files reach you on WhatsApp.',
    ],
    coverAlt: (title: string) => `Cover of ${title}`,
    refundTitle: 'Refund policy',
    refundPolicy: [
      'Before the files are sent: you may cancel the purchase and receive a full refund without giving a reason.',
      'After the files are sent: the purchase cannot be cancelled or refunded for a change of mind, because the package consists of copyable digital files that by their nature cannot be returned.',
      'If the files are defective or do not match the description on this page: you may ask for a replacement or a full refund, at no cost, within 30 days of receiving them.',
      `Send requests on WhatsApp to ${PAYMENT_PHONE}. Refunds are made by the original payment method within 7 days of the cancellation or of the return of the defective files.`,
      'Nothing in this policy limits any better right granted to consumers by Egyptian Consumer Protection Law No. 181 of 2018.',
    ],
    soonSteps: 'This package is not released yet. Tap "Notify me when it is out" and you will hear from us as soon as it is available.',
  },
} as const satisfies Record<Locale, unknown>
