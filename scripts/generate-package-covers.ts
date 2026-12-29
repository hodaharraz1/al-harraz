/**
 * Renders the package cover images in public/package-covers/ from the
 * package data (title, sector, formats, page count) and the firm's logo —
 * no invented claims, just what the package page itself says.
 *
 *   npx tsx scripts/generate-package-covers.ts [slug ...]
 *
 * With no slug it renders every package. Needs a Chromium: set CHROMIUM_PATH
 * to use an installed one, or run `npx playwright install chromium` first.
 * Fonts load from Google Fonts; set COVER_FONTS_CSS to a local stylesheet to
 * work offline.
 */
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { PACKAGES, type LegalPackage } from '../src/data/packages'
import { localizePackage } from '../src/components/packages/localize'
import { locales, type Locale } from '../src/lib/i18n'
import { siteConfig } from '../src/lib/site-config'
import { PACKAGE_COVER_RATIOS, PACKAGE_COVER_SIZES, packageCoverPath } from '../src/lib/package-covers'

const PUBLIC_DIR = path.resolve(import.meta.dirname, '../public')
const FONTS_CSS = process.env['COVER_FONTS_CSS']
  ? pathToFileURL(process.env['COVER_FONTS_CSS']).href
  : 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@500;700&family=Inter:wght@500;700&display=block'

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

function coverHtml(pkg: LegalPackage, locale: Locale, width: number, height: number, logo: string) {
  const view = localizePackage(pkg, locale)
  const ar = locale === 'ar'
  const firm = ar ? siteConfig.legalNameAr : siteConfig.legalNameEn
  const facts = [
    ...(pkg.pagesCount === null ? [] : [ar ? `${pkg.pagesCount} صفحة` : `${pkg.pagesCount} pages`]),
    ...pkg.formats,
  ]
  const titleSize = Math.round(Math.min(width / 14, height / 9))
  return `<!doctype html><html lang="${locale}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8">
<link rel="stylesheet" href="${FONTS_CSS}">
<style>
  * { box-sizing: border-box; margin: 0 }
  body { width: ${width}px; height: ${height}px; background: #fff; color: #0a0d10; display: flex; flex-direction: column;
    font-family: ${ar ? "'IBM Plex Sans Arabic', Inter" : "Inter, 'IBM Plex Sans Arabic'"}, sans-serif; font-weight: 500;
    border-inline-start: 28px solid #086d80; padding: ${Math.round(height * 0.075)}px 84px }
  header { display: flex; align-items: center; gap: 24px; font-size: 30px; font-weight: 700 }
  header img { width: 88px; height: 88px }
  main { flex: 1; display: flex; flex-direction: column; justify-content: center }
  .sector { color: #8a6428; font-size: 34px; font-weight: 700 }
  h1 { font-size: ${titleSize}px; line-height: ${ar ? 1.4 : 1.2}; font-weight: 700; margin-top: 18px; text-wrap: balance }
  footer { display: flex; gap: 18px; font-size: 30px; border-top: 2px solid #ede2cd; padding-top: 28px }
  footer span { background: #ede2cd; border-radius: 999px; padding: 8px 28px }
</style></head><body>
<header><img src="${logo}" alt=""><span>${escapeHtml(firm)}</span></header>
<main><p class="sector">${escapeHtml(view.sectorLabel)}</p><h1>${escapeHtml(view.title)}</h1></main>
<footer>${facts.map((fact) => `<span>${escapeHtml(fact)}</span>`).join('')}</footer>
</body></html>`
}

async function run() {
  const only = process.argv.slice(2)
  const packages = only.length ? PACKAGES.filter((pkg) => only.includes(pkg.slug)) : PACKAGES
  const logo = `data:image/png;base64,${(await readFile(path.join(PUBLIC_DIR, 'logo-icon@2x.png'))).toString('base64')}`
  const htmlFile = path.join(tmpdir(), `package-cover-${process.pid}.html`)
  const browser = await chromium.launch({ executablePath: process.env['CHROMIUM_PATH'] })
  await mkdir(path.join(PUBLIC_DIR, 'package-covers'), { recursive: true })
  try {
    const page = await browser.newPage()
    for (const pkg of packages) {
      for (const locale of locales) {
        for (const ratio of PACKAGE_COVER_RATIOS) {
          const { width, height } = PACKAGE_COVER_SIZES[ratio]
          await page.setViewportSize({ width, height })
          await writeFile(htmlFile, coverHtml(pkg, locale, width, height, logo))
          await page.goto(pathToFileURL(htmlFile).href, { waitUntil: 'load' })
          const problem = await page.evaluate(async () => {
            await document.fonts.ready
            if (![...document.fonts].some((font) => font.status === 'loaded')) return 'fonts did not load'
            const { scrollWidth, scrollHeight, clientWidth, clientHeight } = document.documentElement
            return scrollWidth > clientWidth || scrollHeight > clientHeight ? 'text overflows the cover' : null
          })
          if (problem) throw new Error(`${pkg.slug} ${locale} ${ratio}: ${problem}`)
          const png = await page.screenshot()
          await sharp(png).webp({ quality: 88 }).toFile(path.join(PUBLIC_DIR, packageCoverPath(pkg.slug, locale, ratio)))
        }
      }
    }
  } finally {
    await browser.close()
    await rm(htmlFile, { force: true })
  }
  console.log(`Rendered ${packages.length * locales.length * PACKAGE_COVER_RATIOS.length} covers.`)
}

run().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
