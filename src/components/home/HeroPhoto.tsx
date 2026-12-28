'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { localeDirection, type Locale } from '@/lib/i18n'

/**
 * Full-bleed hero photograph: the Cairo Tower over the Nile, with a felucca
 * in the foreground. Photo by Hatem Ramadan on Unsplash (Unsplash License):
 * https://unsplash.com/photos/felucca-on-nile-river-in-cairo-59RY-ykUIAg
 *
 * As the visitor scrolls down, the photo slowly zooms in (scale 1 → 1.15)
 * while the hero leaves the viewport. The effect is skipped entirely for
 * visitors who prefer reduced motion.
 */
export const HERO_PHOTO_SRC = 'https://images.unsplash.com/photo-1719659018185-8a239c35fb4a'

const MAX_EXTRA_SCALE = 0.15

export function HeroPhoto({ locale }: { locale: Locale }) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const isRtl = localeDirection[locale] === 'rtl'

  useEffect(() => {
    const wrapper = wrapperRef.current
    if (!wrapper) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const height = wrapper.parentElement?.offsetHeight || window.innerHeight
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1)
      wrapper.style.transform = `scale(${1 + progress * MAX_EXTRA_SCALE})`
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div ref={wrapperRef} className="absolute inset-0 origin-center will-change-transform">
        <Image
          src={HERO_PHOTO_SRC}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-center"
        />
      </div>
      {/* Even dark wash so white text reads anywhere on the photo… */}
      <div className="absolute inset-0 bg-navy-950/60" />
      {/* …deepened on the reading side (start), and towards the bottom. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${isRtl ? '270deg' : '90deg'}, color-mix(in srgb, var(--color-navy-950) 75%, transparent), transparent 75%)`,
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950 to-transparent" />
    </div>
  )
}
