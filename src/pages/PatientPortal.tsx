import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

const DEMO_APPTS = [
  {
    id: 'a1',
    whenKey: 'portal.demoAppt1When',
    withKey: 'portal.demoAppt1With',
    typeKey: 'portal.demoAppt1Type',
  },
  {
    id: 'a2',
    whenKey: 'portal.demoAppt2When',
    withKey: 'portal.demoAppt2With',
    typeKey: 'portal.demoAppt2Type',
  },
] as const

export function PatientPortal() {
  const { t } = useI18n()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [session, setSession] = useState<{ email: string } | null>(null)

  const login = (ev: FormEvent) => {
    ev.preventDefault()
    setError('')
    if (!email.includes('@')) {
      setError(t('errors.portalEmail'))
      return
    }
    if (password.length < 4) {
      setError(t('errors.portalPassword'))
      return
    }
    setSession({ email })
  }

  const logout = () => {
    setSession(null)
    setPassword('')
  }

  if (session) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-3xl font-semibold text-slate-900">{t('portal.welcome')}</h1>
            <p className="mt-1 text-slate-600">
              {t('portal.signedIn').replace('{email}', session.email)}
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            {t('portal.signOut')}
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="font-display text-xl font-semibold text-slate-900">{t('portal.upcoming')}</h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {DEMO_APPTS.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-col gap-1 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-slate-900">{t(row.withKey)}</p>
                    <p className="text-sm text-slate-600">{t(row.typeKey)}</p>
                  </div>
                  <p className="text-sm font-semibold text-hospital-800">{t(row.whenKey)}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/appointments"
              className="mt-4 inline-flex rounded-xl bg-hospital-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-hospital-700"
            >
              {t('portal.scheduleNew')}
            </Link>
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-semibold text-slate-900">{t('portal.messagesTitle')}</h3>
              <p className="mt-2 text-sm text-slate-600">{t('portal.messagesBody')}</p>
              <button
                type="button"
                className="mt-4 w-full rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t('portal.compose')}
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900">{t('portal.billingTitle')}</h3>
              <p className="mt-2 text-sm text-slate-600">{t('portal.billingBody')}</p>
              <button
                type="button"
                className="mt-4 w-full rounded-xl bg-hospital-600 py-2.5 text-sm font-semibold text-white hover:bg-hospital-700"
              >
                {t('portal.payNow')}
              </button>
            </div>
          </aside>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900">
            {t('portal.title')}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{t('portal.lead')}</p>
          <ul className="mt-8 space-y-3 text-sm text-slate-600">
            <li className="flex gap-2">
              <span className="text-hospital-600">✓</span> {t('portal.feat1')}
            </li>
            <li className="flex gap-2">
              <span className="text-hospital-600">✓</span> {t('portal.feat2')}
            </li>
            <li className="flex gap-2">
              <span className="text-hospital-600">✓</span> {t('portal.feat3')}
            </li>
          </ul>
          <p className="mt-8 text-sm text-slate-500">
            {t('portal.careNow')}{' '}
            <Link to="/emergency" className="font-semibold text-red-600 hover:text-red-700">
              {t('portal.emergencyPageLink')}
            </Link>{' '}
            ·{' '}
            <a href={`tel:${site.phone.replace(/\D/g, '')}`} className="font-semibold text-hospital-700">
              {site.phone}
            </a>
          </p>
        </div>

        <form
          onSubmit={login}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-slate-900">{t('portal.signIn')}</h2>
          {error && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
              {error}
            </p>
          )}
          <label className="mt-6 block text-sm font-medium text-slate-700">{t('portal.email')}</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
            autoComplete="username"
          />
          <label className="mt-4 block text-sm font-medium text-slate-700">{t('portal.password')}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
            autoComplete="current-password"
          />
          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-hospital-600 py-3 text-sm font-semibold text-white hover:bg-hospital-700"
          >
            {t('portal.continue')}
          </button>
          <p className="mt-4 text-center text-sm text-slate-500">
            <button type="button" className="font-semibold text-hospital-700 hover:underline">
              {t('portal.forgot')}
            </button>{' '}
            {t('portal.forgotDemo')}
          </p>
        </form>
      </div>
    </div>
  )
}
