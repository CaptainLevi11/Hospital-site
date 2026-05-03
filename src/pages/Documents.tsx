import { Link } from 'react-router-dom'
import { documentEntries } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Documents() {
  const { t, locale } = useI18n()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-gov-800">{t('nav.documents')}</p>
        <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-slate-900">
          {t('documentsPage.title')}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{t('documentsPage.lead')}</p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-4">
        <aside className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-1">
          <p className="text-sm font-bold text-slate-900">{t('documentsPage.categories.acts')}</p>
          <p className="mt-4 text-sm font-bold text-slate-900">{t('documentsPage.categories.charter')}</p>
          <p className="mt-4 text-sm font-bold text-slate-900">
            {t('documentsPage.categories.guidelines')}
          </p>
          <p className="mt-4 text-sm font-bold text-slate-900">{t('documentsPage.categories.orders')}</p>
          <p className="mt-4 text-sm font-bold text-slate-900">{t('documentsPage.categories.rti')}</p>
          <Link
            to="/citizen"
            className="mt-6 inline-flex w-full justify-center rounded-lg bg-gov-800 py-2.5 text-center text-sm font-bold text-white hover:bg-gov-900"
          >
            {t('citizenPage.grievanceCta')}
          </Link>
        </aside>
        <ul className="space-y-3 lg:col-span-3">
          {documentEntries.map((d) => (
            <li
              key={d.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-gov-200"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-gov-800">
                {t(`documentsPage.categories.${d.cat}`)}
              </p>
              <p className="mt-2 font-medium text-slate-900">
                {locale === 'mr' ? d.titleMr : d.title}
              </p>
              <button
                type="button"
                className="mt-3 text-sm font-bold text-gov-800 hover:text-gov-900"
              >
                {t('documentsPage.download')}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
