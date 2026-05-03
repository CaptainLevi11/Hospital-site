import { useState, type FormEvent } from 'react'
import { site } from '../data/content'

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900">
          Contact &amp; location
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Reach billing, medical records, or share feedback. The map area is a placeholder you can
          replace with Google Maps or Mapbox embed.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-inner">
            <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-slate-200 to-hospital-100">
              <p className="text-sm font-medium text-slate-600">Map embed placeholder</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">Main campus</h2>
            <p className="mt-2 text-slate-600">{site.address}</p>
            <p className="mt-4 text-sm text-slate-600">
              Phone:{' '}
              <a className="font-semibold text-hospital-700" href={`tel:${site.phone.replace(/\D/g, '')}`}>
                {site.phone}
              </a>
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Email:{' '}
              <a className="font-semibold text-hospital-700" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="font-display text-xl font-semibold text-slate-900">Send a message</h2>
          {sent ? (
            <p className="mt-6 rounded-xl bg-hospital-50 px-4 py-3 text-sm text-hospital-900">
              Thanks — this demo doesn’t transmit data, but your UI flow is ready for an API.
            </p>
          ) : (
            <>
              <label className="mt-6 block text-sm font-medium text-slate-700">Topic</label>
              <select className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/20">
                <option>General question</option>
                <option>Billing</option>
                <option>Medical records</option>
                <option>Feedback / complaint</option>
              </select>
              <label className="mt-4 block text-sm font-medium text-slate-700">Your email</label>
              <input
                type="email"
                required
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/20"
              />
              <label className="mt-4 block text-sm font-medium text-slate-700">Message</label>
              <textarea
                required
                rows={5}
                className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm outline-none focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/20"
              />
              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-hospital-600 py-3 text-sm font-semibold text-white hover:bg-hospital-700"
              >
                Send (demo)
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  )
}
