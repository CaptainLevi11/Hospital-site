import { Link } from 'react-router-dom'
import { schemeItems } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Schemes() {
  const { t } = useI18n()
  const state = schemeItems.filter((s) => s.tier === 'state')
  const central = schemeItems.filter((s) => s.tier === 'central')

  const grid = (items: typeof schemeItems) => (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (
        <article
          key={s.id}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-gov-300 hover:shadow-md"
        >
          <span className="text-2xl" aria-hidden>
            {s.icon}
          </span>
          <h2 className="mt-3 font-display text-lg font-semibold text-slate-900">
            {t(`schemes.items.${s.id}.title`)}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {t(`schemes.items.${s.id}.desc`)}
          </p>
          <button
            type="button"
            className="mt-4 text-sm font-bold text-gov-800 hover:text-gov-900"
          >
            {t('documentsPage.download')}
          </button>
        </article>
      ))}
    </div>
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-gov-800">
          {t('nav.schemes')}
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-slate-900">
          {t('schemesPage.title')}
        </h1>
        <p className="mt-4 text-lg text-slate-600">{t('schemesPage.lead')}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            to="/citizen"
            className="rounded-lg bg-gov-800 px-4 py-2 text-sm font-bold text-white hover:bg-gov-900"
          >
            {t('nav.citizen')}
          </Link>
          <Link
            to="/documents"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-50"
          >
            {t('nav.documents')}
          </Link>
        </div>
      </header>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-slate-900">
          {t('schemesPage.stateTitle')}
        </h2>
        {grid(state)}
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-slate-900">
          {t('schemesPage.centralTitle')}
        </h2>
        {grid(central)}
      </section>
    </div>
  )
}
