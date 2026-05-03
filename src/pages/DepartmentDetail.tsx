import { Link, useParams } from 'react-router-dom'
import { doctors, getDepartmentBySlug, getDepartmentCopy } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function DepartmentDetail() {
  const { locale } = useI18n()
  const { slug } = useParams()
  const dept = slug ? getDepartmentBySlug(slug) : undefined

  if (!dept) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-2xl font-semibold text-slate-900">Department not found</h1>
        <Link to="/departments" className="mt-6 inline-block font-semibold text-hospital-700">
          ← Back to departments
        </Link>
      </div>
    )
  }

  const staff = doctors.filter((d) => d.departmentId === dept.id)
  const copy = getDepartmentCopy(dept, locale)

  return (
    <div>
      <div className="border-b border-slate-200 bg-gradient-to-b from-hospital-50/80 to-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            to="/departments"
            className="text-sm font-semibold text-hospital-700 hover:text-hospital-800"
          >
            ← All departments
          </Link>
          <div className="mt-6 flex flex-wrap items-start gap-6">
            <span
              className="flex h-16 w-16 items-center justify-center rounded-2xl bg-hospital-600 text-3xl text-white shadow-lg"
              aria-hidden
            >
              {dept.icon}
            </span>
            <div>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900">
                {copy.name}
              </h1>
              <p className="mt-4 max-w-3xl text-lg text-slate-600">{copy.summary}</p>
              <dl className="mt-6 flex flex-wrap gap-6 text-sm">
                <div>
                  <dt className="font-medium text-slate-500">Department head</dt>
                  <dd className="mt-1 font-semibold text-slate-900">{dept.head}</dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-500">Access</dt>
                  <dd className="mt-1 font-semibold text-slate-900">{dept.waitTime}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-slate-900">Services</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dept.services.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-sm"
                >
                  <span className="h-2 w-2 rounded-full bg-hospital-500" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="font-display text-lg font-semibold text-slate-900">Next step</h2>
            <p className="mt-2 text-sm text-slate-600">
              Book with any clinician in this department or message your care team after hours.
            </p>
            <Link
              to="/appointments"
              className="mt-4 block rounded-xl bg-hospital-600 py-3 text-center text-sm font-semibold text-white hover:bg-hospital-700"
            >
              Schedule a visit
            </Link>
            <Link
              to={`/doctors?dept=${dept.id}`}
              className="mt-3 block rounded-xl border border-slate-200 bg-white py-3 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Browse doctors
            </Link>
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Featured clinicians
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {staff.map((doc) => (
              <Link
                key={doc.id}
                to={`/doctors/${doc.id}`}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-hospital-200 hover:shadow-md"
              >
                <img
                  src={doc.photo}
                  alt=""
                  className="h-24 w-24 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-slate-900">{doc.name}</p>
                  <p className="text-sm text-slate-600">{doc.title}</p>
                  <p className="mt-2 text-xs font-medium text-hospital-700">
                    Next: {doc.nextAvailable}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
