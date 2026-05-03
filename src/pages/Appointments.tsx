import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { doctors, getDepartmentName, site } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

type FormState = {
  patientName: string
  email: string
  phone: string
  doctorId: string
  preferredDate: string
  visitType: string
  notes: string
}

const initial: FormState = {
  patientName: '',
  email: '',
  phone: '',
  doctorId: '',
  preferredDate: '',
  visitType: 'new-patient',
  notes: '',
}

export function Appointments() {
  const { t, locale } = useI18n()
  const [form, setForm] = useState<FormState>(initial)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {}
    if (!form.patientName.trim()) e.patientName = t('errors.validationName')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('errors.validationEmail')
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = t('errors.validationPhone')
    if (!form.doctorId) e.doctorId = t('errors.validationDoctor')
    if (!form.preferredDate) e.preferredDate = t('errors.validationDate')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    window.scrollTo(0, 0)
  }

  if (submitted) {
    const doc = doctors.find((d) => d.id === form.doctorId)
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-hospital-200 bg-hospital-50/80 p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-hospital-600 text-2xl text-white">
            ✓
          </div>
          <h1 className="font-display mt-6 text-3xl font-semibold text-slate-900">
            {t('appointments.successTitle')}
          </h1>
          <p className="mt-4 text-slate-600">
            {t('appointments.successIntro')}{' '}
            <strong>{form.patientName.trim()}</strong>. {t('appointments.successVisitFor')}{' '}
            <strong>{form.preferredDate}</strong>
            {doc ? (
              <>
                {' '}
                {t('appointments.successWith')} <strong>{doc.name}</strong>.
              </>
            ) : (
              t('appointments.successNoDocEnd')
            )}{' '}
            {t('appointments.summaryEmail')} <strong>{form.email}</strong>.
          </p>
          <p className="mt-4 text-sm text-slate-500">{t('appointments.demoNote')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false)
                setForm(initial)
                setErrors({})
              }}
              className="rounded-xl bg-hospital-600 px-5 py-3 text-sm font-semibold text-white hover:bg-hospital-700"
            >
              {t('appointments.bookAnother')}
            </button>
            <Link
              to="/patient-portal"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t('appointments.openPortal')}
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900">
            {t('appointments.title')}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{t('appointments.lead')}</p>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">{t('appointments.helpTitle')}</p>
            <p className="mt-2 text-sm text-slate-600">
              {t('appointments.helpCall')}{' '}
              <a className="font-semibold text-hospital-700" href={`tel:${site.phone.replace(/\D/g, '')}`}>
                {site.phone}
              </a>{' '}
              {t('appointments.helpOrBrowse')}{' '}
              <Link to="/doctors" className="font-semibold text-hospital-700">
                {t('appointments.helpDoctorsLink')}
              </Link>
              .
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="lg:col-span-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700">{t('appointments.nameLbl')}</label>
              <input
                required
                value={form.patientName}
                onChange={(e) => setForm((f) => ({ ...f, patientName: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
                autoComplete="name"
              />
              {errors.patientName && (
                <p className="mt-1 text-sm text-red-600">{errors.patientName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">{t('appointments.emailLbl')}</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
                autoComplete="email"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">{t('appointments.phoneLbl')}</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
                autoComplete="tel"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700">{t('appointments.doctorLbl')}</label>
              <select
                value={form.doctorId}
                onChange={(e) => setForm((f) => ({ ...f, doctorId: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
              >
                <option value="">{t('appointments.doctorSelect')}</option>
                <option value="any">{t('appointments.doctorAny')}</option>
                {doctors.map((d) => {
                  const dept = getDepartmentName(d.departmentId, locale)
                  return (
                    <option key={d.id} value={d.id}>
                      {d.name} — {dept}
                    </option>
                  )
                })}
              </select>
              {errors.doctorId && <p className="mt-1 text-sm text-red-600">{errors.doctorId}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">{t('appointments.dateLbl')}</label>
              <input
                type="date"
                value={form.preferredDate}
                onChange={(e) => setForm((f) => ({ ...f, preferredDate: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
              />
              {errors.preferredDate && (
                <p className="mt-1 text-sm text-red-600">{errors.preferredDate}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">{t('appointments.visitTypeLbl')}</label>
              <select
                value={form.visitType}
                onChange={(e) => setForm((f) => ({ ...f, visitType: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
              >
                <option value="new-patient">{t('appointments.visitNew')}</option>
                <option value="follow-up">{t('appointments.visitFollow')}</option>
                <option value="urgent">{t('appointments.visitUrgent')}</option>
                <option value="procedure">{t('appointments.visitProcedure')}</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700">{t('appointments.notesLbl')}</label>
              <textarea
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                rows={4}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none ring-hospital-500/20 focus:border-hospital-500 focus:ring-4"
                placeholder={t('appointments.notesPh')}
              />
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">{t('appointments.privacyNote')}</p>
            <button
              type="submit"
              className="rounded-xl bg-hospital-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-hospital-700"
            >
              {t('appointments.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
