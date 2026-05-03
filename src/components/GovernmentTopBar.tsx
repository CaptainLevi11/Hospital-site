import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'
import type { Locale } from '../i18n/locale'

export function GovernmentTopBar() {
  const { locale, setLocale, t } = useI18n()
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const openA11y = () => {
    window.dispatchEvent(new CustomEvent('open-a11y-toolbar'))
  }

  const onSearch = (e: FormEvent) => {
    e.preventDefault()
    const s = q.trim()
    navigate(s ? `/search?q=${encodeURIComponent(s)}` : '/search')
  }

  const pill = (value: Locale, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => setLocale(value)}
      className={`rounded px-2 py-0.5 text-[11px] font-bold transition ${
        locale === value ? 'bg-slate-700 text-white' : 'text-slate-600 hover:bg-slate-200'
      }`}
      aria-pressed={locale === value}
    >
      {label}
    </button>
  )

  return (
    <div className="border-b border-slate-300 bg-slate-200 text-slate-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-1.5 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold tracking-wide sm:text-xs">{t('topBar.mahaLine')}</p>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openA11y}
            className="rounded p-1 text-slate-700 hover:bg-slate-300"
            title={t('a11y.title')}
            aria-label={t('a11y.open')}
          >
            <span aria-hidden>♿</span>
          </button>
          <form onSubmit={onSearch} className="hidden items-center gap-1 sm:flex">
            <label className="sr-only" htmlFor="top-search">
              {t('topBar.search')}
            </label>
            <input
              id="top-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('topBar.search')}
              className="w-36 rounded border border-slate-300 bg-white px-2 py-1 text-xs outline-none ring-orange-500/30 focus:ring-2 lg:w-44"
            />
            <button
              type="submit"
              className="rounded bg-slate-600 px-2 py-1 text-xs font-semibold text-white hover:bg-slate-700"
            >
              {t('topBar.searchGo')}
            </button>
          </form>
          <button
            type="button"
            onClick={() => navigate('/gallery')}
            className="hidden text-[11px] font-semibold text-slate-700 underline-offset-2 hover:underline sm:inline"
          >
            {t('topBar.quickGallery')}
          </button>
          <div
            className="flex items-center rounded border border-slate-300 bg-white px-0.5 py-0.5"
            role="group"
            aria-label={t('topBar.langShort')}
          >
            {pill('en', 'A')}
            {pill('mr', 'अ')}
          </div>
        </div>
      </div>
      <div className="flex h-1 w-full">
        <span className="h-full flex-1 bg-[#FF9933]" aria-hidden />
        <span className="h-full flex-1 bg-white" aria-hidden />
        <span className="h-full flex-1 bg-[#138808]" aria-hidden />
      </div>
    </div>
  )
}
