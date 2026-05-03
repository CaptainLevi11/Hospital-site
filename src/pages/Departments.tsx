import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { departments, getDepartmentCopy } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Departments() {
  const { locale, t } = useI18n()
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return departments
    return departments.filter((d) => {
      const copy = getDepartmentCopy(d, locale)
      return (
        copy.name.toLowerCase().includes(s) ||
        copy.summary.toLowerCase().includes(s) ||
        d.services.some((x) => x.toLowerCase().includes(s))
      )
    })
  }, [q, locale])

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900">
          {t('pages.departmentsTitle')}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{t('pages.departmentsLead')}</p>
      </header>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="block w-full max-w-md">
          <span className="sr-only">{t('pages.departmentsSearchSr')}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('pages.departmentsSearchPh')}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 placeholder:text-slate-400 focus:border-hospital-500 focus:ring-4"
          />
        </label>
        <p className="text-sm text-slate-500">
          {t('pages.departmentsShowing')} <strong className="text-slate-800">{filtered.length}</strong>{' '}
          {t('pages.departmentsOf')} {departments.length}
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => {
          const copy = getDepartmentCopy(d, locale)
          return (
            <Link
              key={d.id}
              to={`/departments/${d.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-hospital-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-3xl" aria-hidden>
                  {d.icon}
                </span>
                <span className="rounded-full bg-hospital-50 px-2.5 py-1 text-xs font-medium text-hospital-800">
                  {d.waitTime}
                </span>
              </div>
              <h2 className="font-display mt-4 text-xl font-semibold text-slate-900 group-hover:text-hospital-800">
                {copy.name}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{copy.summary}</p>
              <p className="mt-4 text-sm font-semibold text-hospital-700">{t('pages.departmentsView')} →</p>
            </Link>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
          {t('pages.departmentsNone')}{' '}
          <button type="button" className="font-semibold text-hospital-700 underline" onClick={() => setQ('')}>
            {t('pages.departmentsClear')}
          </button>
        </p>
      )}
    </div>
  )
}
