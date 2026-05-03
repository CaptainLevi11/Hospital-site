import { Link } from 'react-router-dom'
import { site } from '../data/content'

export function Emergency() {
  return (
    <div>
      <section className="bg-gradient-to-br from-red-700 via-red-800 to-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-200">
            If this is a life-threatening emergency
          </p>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Call 911 immediately
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-red-100/90">
            For urgent but non-life-threatening concerns, our emergency department is open 24 hours.
            When in doubt, call — we can help you decide the safest path.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="tel:911"
              className="inline-flex rounded-xl bg-white px-5 py-3 text-sm font-semibold text-red-800 shadow-lg hover:bg-red-50"
            >
              Call 911
            </a>
            <a
              href={`tel:${site.emergencyPhone.replace(/\D/g, '')}`}
              className="inline-flex rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
            >
              ER desk: {site.emergencyPhone}
            </a>
            <Link
              to="/appointments"
              className="inline-flex rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
            >
              Non-urgent scheduling
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              When to come to the ER
            </h2>
            <ul className="mt-6 space-y-4 text-slate-600">
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-red-500" />
                Chest pain, trouble breathing, sudden weakness, or confusion
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-red-500" />
                Major injury, uncontrolled bleeding, or suspected stroke
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-red-500" />
                Severe abdominal pain, high fever with stiff neck, or pregnancy complications
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              What to expect
            </h2>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-slate-600">
              <li>Triage nurse assesses severity — sickest patients are seen first.</li>
              <li>Registration can happen at bedside if you are unstable.</li>
              <li>We partner with urgent care and telehealth when appropriate.</li>
            </ol>
            <p className="mt-6 text-sm text-slate-500">
              {site.address} · Main campus emergency entrance with covered drop-off.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
