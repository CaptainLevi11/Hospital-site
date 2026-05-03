import { useMemo, useState } from 'react'
import { newsItems } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function News() {
  const { t, locale } = useI18n()
  const [cat, setCat] = useState<string>('__all__')

  const categories = useMemo(() => {
    const ids = Array.from(new Set(newsItems.map((n) => n.category)))
    return [{ id: '__all__', label: t('pages.newsAll') }, ...ids.map((id) => {
      const sample = newsItems.find((n) => n.category === id)
      return {
        id,
        label: locale === 'mr' ? sample?.categoryMr ?? id : id,
      }
    })]
  }, [locale, t])

  const filtered = useMemo(() => {
    if (cat === '__all__') return newsItems
    return newsItems.filter((n) => n.category === cat)
  }, [cat])

  const dateLocale = locale === 'mr' ? 'mr-IN' : 'en-IN'

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900">
          {t('pages.newsroomTitle')}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{t('pages.newsroomLead')}</p>
      </header>

      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              c.id === cat
                ? 'bg-hospital-600 text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className="mt-10 space-y-6">
        {filtered.map((n) => (
          <li
            key={n.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-hospital-200 hover:shadow-md sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-hospital-700">
              {locale === 'mr' ? n.categoryMr : n.category}
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-slate-900">
              {locale === 'mr' ? n.titleMr : n.title}
            </h2>
            <time className="mt-2 block text-sm text-slate-500" dateTime={n.date}>
              {new Date(n.date).toLocaleDateString(dateLocale, {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
            <p className="mt-4 text-slate-600">{locale === 'mr' ? n.excerptMr : n.excerpt}</p>
            <button
              type="button"
              className="mt-4 text-sm font-semibold text-hospital-700 hover:text-hospital-800"
            >
              {t('pages.newsReadMore')}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
