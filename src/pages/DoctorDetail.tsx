import { Link, useParams } from 'react-router-dom'
import { getDepartmentName, getDepartmentSlug, getDoctorById } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function DoctorDetail() {
  const { locale } = useI18n()
  const { id } = useParams()
  const doc = id ? getDoctorById(id) : undefined

  if (!doc) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-semibold text-slate-900">Clinician not found</h1>
        <Link to="/doctors" className="mt-6 inline-block font-semibold text-hospital-700">
          ← Find a doctor
        </Link>
      </div>
    )
  }

  const deptName = getDepartmentName(doc.departmentId, locale)
  const deptSlug = getDepartmentSlug(doc.departmentId)

  return (
    <div>
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Link to="/doctors" className="text-sm font-semibold text-hospital-700 hover:text-hospital-800">
            ← All doctors
          </Link>
          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start">
            <img
              src={doc.photo}
              alt=""
              className="h-40 w-40 rounded-3xl object-cover shadow-lg sm:h-48 sm:w-48"
            />
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-hospital-700">
                {deptName}
              </p>
              <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-slate-900">
                {doc.name}
              </h1>
              <p className="mt-2 text-lg text-slate-600">{doc.title}</p>
              <p className="mt-4 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">Languages:</span>{' '}
                {doc.languages.join(', ')}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">Next availability:</span>{' '}
                {doc.nextAvailable}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/appointments"
                  className="inline-flex rounded-xl bg-hospital-600 px-5 py-3 text-sm font-semibold text-white hover:bg-hospital-700"
                >
                  Request appointment
                </Link>
                <Link
                  to={deptSlug ? `/departments/${deptSlug}` : '/departments'}
                  className="inline-flex rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Department info
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-slate-900">About</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{doc.bio}</p>
          </div>
          <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="font-semibold text-slate-900">Patient tip</h3>
            <p className="mt-2 text-sm text-slate-600">
              Bring an updated medication list and insurance card. New patients should arrive 20
              minutes early for registration.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
