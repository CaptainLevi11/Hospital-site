import { hospitalGallery } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Gallery() {
  const { locale, t } = useI18n()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-600">{t('nav.gallery')}</p>
        <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-slate-900">
          {t('home.carouselTitle')}
        </h1>
        <p className="mt-4 max-w-3xl text-slate-600">{t('home.carouselLead')}</p>
      </header>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {hospitalGallery.map((img) => (
          <figure
            key={img.id}
            className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <img
              src={img.src}
              alt={locale === 'mr' ? img.altMr : img.alt}
              className="w-full object-cover"
              loading="lazy"
            />
            <figcaption className="border-t border-slate-100 px-4 py-3 text-sm text-slate-700">
              {locale === 'mr' ? img.captionMr ?? img.caption : img.caption ?? img.captionMr}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
