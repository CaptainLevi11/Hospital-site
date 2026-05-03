import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { logError } from '../lib/errorLog'
import { useI18n } from '../i18n/I18nProvider'
import { globalSearch } from '../search/searchSite'

export function Search() {
  const { t, locale } = useI18n()
  const [params] = useSearchParams()
  const rawQ = params.get('q') ?? ''

  const { hits, error } = useMemo(() => {
    try {
      return { hits: globalSearch(rawQ, locale, t), error: null as string | null }
    } catch (e) {
      logError('globalSearch', e)
      return { hits: [] as ReturnType<typeof globalSearch>, error: 'search failed' }
    }
  }, [rawQ, locale, t])

  const grouped = useMemo(() => {
    const m = new Map<string, typeof hits>()
    for (const h of hits) {
      const list = m.get(h.category) ?? []
      list.push(h)
      m.set(h.category, list)
    }
    return Array.from(m.entries())
  }, [hits])

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold text-slate-900">{t('search.title')}</h1>
      <p className="mt-2 text-sm text-slate-600">{t('search.hint')}</p>

      {rawQ.trim() ? (
        <p className="mt-4 text-slate-800">
          <span className="font-semibold">{t('search.forQuery')}</span> “{rawQ.trim()}”
        </p>
      ) : (
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {t('search.emptyState')}
        </p>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {t('errors.searchFailed')}
        </p>
      )}

      {!error && rawQ.trim() && hits.length === 0 && (
        <p className="mt-8 text-slate-600">{t('search.noResults')}</p>
      )}

      <div className="mt-10 space-y-10">
        {grouped.map(([category, items]) => (
          <section key={category}>
            <h2 className="border-b border-slate-200 pb-2 font-display text-lg font-semibold text-orange-700">
              {category}
            </h2>
            <ul className="mt-4 space-y-4">
              {items.map((hit) => (
                <li key={`${hit.id}-${hit.to}`} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                  {hit.to.startsWith('http') ? (
                    <a
                      href={hit.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-gov-800 hover:underline"
                    >
                      {hit.title} ↗
                    </a>
                  ) : (
                    <Link to={hit.to} className="font-semibold text-gov-800 hover:underline">
                      {hit.title}
                    </Link>
                  )}
                  <p className="mt-1 text-sm text-slate-600">{hit.snippet}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
