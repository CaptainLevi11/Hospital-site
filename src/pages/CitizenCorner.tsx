import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18nProvider'

export function CitizenCorner() {
  const { t } = useI18n()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-gov-800">{t('nav.citizen')}</p>
        <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-slate-900">
          {t('citizenPage.title')}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{t('citizenPage.lead')}</p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {t('citizenPage.grievanceTitle')}
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">{t('citizenPage.grievanceBody')}</p>
          <Link
            to="/contact"
            className="mt-6 inline-flex rounded-lg bg-gov-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-gov-900"
          >
            {t('citizenPage.grievanceCta')}
          </Link>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {t('citizenPage.servicesTitle')}
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">{t('citizenPage.servicesBody')}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/patient-portal"
              className="inline-flex flex-1 justify-center rounded-lg bg-white px-4 py-2.5 text-center text-sm font-bold text-gov-900 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              {t('citizenPage.portalCta')}
            </Link>
            <Link
              to="/appointments"
              className="inline-flex flex-1 justify-center rounded-lg bg-gov-800 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-gov-900"
            >
              {t('nav.appointments')}
            </Link>
          </div>
        </section>
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8 lg:col-span-2">
          <h2 className="font-display text-xl font-semibold text-slate-900">{t('citizenPage.rtiTitle')}</h2>
          <p className="mt-4 text-slate-700">{t('citizenPage.rtiBody')}</p>
        </section>
      </div>
    </div>
  )
}
