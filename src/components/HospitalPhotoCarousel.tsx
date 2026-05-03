import { useCallback, useEffect, useRef, useState } from 'react'
import type { GalleryImage } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

type Props = {
  images: GalleryImage[]
}

export function HospitalPhotoCarousel({ images }: Props) {
  const { locale, t } = useI18n()
  const scroller = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState(0)

  const slideWidth = useCallback(() => {
    const el = scroller.current
    if (!el || !el.firstElementChild) return 0
    const card = el.firstElementChild as HTMLElement
    return card.offsetWidth + 16
  }, [])

  const scrollByDir = useCallback(
    (dir: -1 | 1) => {
      const el = scroller.current
      if (!el) return
      const w = slideWidth() || el.clientWidth * 0.85
      el.scrollBy({ left: dir * w, behavior: 'smooth' })
    },
    [slideWidth],
  )

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const onScroll = () => {
      const w = slideWidth() || 1
      const i = Math.round(el.scrollLeft / w)
      setActive(Math.min(images.length - 1, Math.max(0, i)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [images.length, slideWidth])

  useEffect(() => {
    if (paused || images.length < 2) return
    const id = window.setInterval(() => {
      const el = scroller.current
      if (!el) return
      const max = el.scrollWidth - el.clientWidth - 4
      if (el.scrollLeft >= max) {
        el.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        scrollByDir(1)
      }
    }, 5500)
    return () => window.clearInterval(id)
  }, [paused, images.length, scrollByDir])

  if (images.length === 0) return null

  return (
    <div className="relative border-b border-slate-200 bg-slate-100">
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 py-6 sm:px-6 lg:px-8 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300"
        style={{ scrollbarWidth: 'thin' }}
      >
        {images.map((img) => (
          <figure
            key={img.id}
            className="relative w-[min(88vw,520px)] shrink-0 snap-center overflow-hidden rounded-xl bg-slate-900 shadow-lg"
          >
            <img
              src={img.src}
              alt={locale === 'mr' ? img.altMr : img.alt}
              className="h-[min(52vw,320px)] w-full object-cover sm:h-[280px] lg:h-[320px]"
              loading="lazy"
            />
            {(img.caption || img.captionMr) && (
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-4 text-sm font-medium text-white">
                {locale === 'mr' ? img.captionMr ?? img.caption : img.caption ?? img.captionMr}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <div
        className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1 rounded-md bg-black/70 px-1 py-1 shadow-lg"
        role="group"
        aria-label={t('aria.carouselControls')}
      >
        <button
          type="button"
          onClick={() => scrollByDir(-1)}
          className="pointer-events-auto rounded px-3 py-2 text-lg font-bold text-white hover:bg-white/15"
          aria-label={t('aria.carouselPrev')}
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="pointer-events-auto rounded px-3 py-2 text-sm font-semibold text-white hover:bg-white/15"
          aria-pressed={paused}
          aria-label={paused ? t('aria.carouselPlay') : t('aria.carouselPause')}
        >
          {paused ? '▶' : '❚❚'}
        </button>
        <button
          type="button"
          onClick={() => scrollByDir(1)}
          className="pointer-events-auto rounded px-3 py-2 text-lg font-bold text-white hover:bg-white/15"
          aria-label={t('aria.carouselNext')}
        >
          ›
        </button>
        <span className="pointer-events-none px-2 text-xs text-white/90">
          {active + 1}/{images.length}
        </span>
      </div>
    </div>
  )
}
