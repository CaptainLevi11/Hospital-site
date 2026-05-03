import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { departments, doctors, getDepartmentName } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Doctors() {
  const { locale, t } = useI18n()
  const [params, setParams] = useSearchParams()
  const deptId = params.get('dept') ?? ''
  const q = params.get('q') ?? ''

  const setDept = (id: string) => {
    const next = new URLSearchParams(params)
    if (id) next.set('dept', id)
    else next.delete('dept')
    setParams(next, { replace: true })
  }

  const setQ = (value: string) => {
    const next = new URLSearchParams(params)
    if (value.trim()) next.set('q', value.trim())
    else next.delete('q')
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    let list = doctors
    if (deptId) list = list.filter((d) => d.departmentId === deptId)
    const s = q.toLowerCase()
    if (s) {
      list = list.filter((d) => {
        const title = locale === 'mr' ? d.titleMr : d.title
        const bio = locale === 'mr' ? d.bioMr : d.bio
        return (
          d.name.toLowerCase().includes(s) ||
          title.toLowerCase().includes(s) ||
          bio.toLowerCase().includes(s) ||
          getDepartmentName(d.departmentId, locale).toLowerCase().includes(s)
        )
      })
    }
    return list
  }, [deptId, q, locale])

  const matchLine =
    filtered.length === 1
      ? t('pages.doctorsMatchOne')
      : t('pages.doctorsMatchMany').replace('{n}', String(filtered.length))

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900">
          {t('pages.doctorsTitle')}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{t('pages.doctorsLead')}</p>
      </header>

      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-end">
        <label className="flex-1">
          <span className="mb-2 block text-sm font-medium text-slate-700">{t('pages.doctorsSearchLbl')}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('pages.doctorsSearchPh')}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
          />
        </label>
        <label className="lg:w-64">
          <span className="mb-2 block text-sm font-medium text-slate-700">{t('pages.doctorsDeptLbl')}</span>
          <select
            value={deptId}
            onChange={(e) => setDept(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
          >
            <option value="">{t('pages.doctorsDeptAll')}</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {getDepartmentName(d.id, locale)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-sm text-slate-500">{matchLine}</p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {filtered.map((doc) => (
          <li key={doc.id}>
            <Link
              to={`/doctors/${doc.id}`}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-hospital-300 hover:shadow-md"
            >
              <img
                src={doc.photo}
                alt=""
                className="h-28 w-28 rounded-2xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold text-slate-900">{doc.name}</p>
                <p className="text-sm text-slate-600">{locale === 'mr' ? doc.titleMr : doc.title}</p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wide text-hospital-700">
                  {getDepartmentName(doc.departmentId, locale)}
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  <span className="font-medium text-slate-800">{t('pages.doctorsNextAvail')}:</span>{' '}
                  {doc.nextAvailable}
                </p>
                <p className="mt-2 text-sm font-semibold text-hospital-700">{t('pages.doctorsProfile')} →</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
          {t('pages.doctorsNone')}
        </p>
      )}
    </div>
  )
}
