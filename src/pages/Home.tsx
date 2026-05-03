import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HospitalPhotoCarousel } from '../components/HospitalPhotoCarousel'
import {
  departments,
  getDepartmentCopy,
  helplineItems,
  hospitalGallery,
  hospitalStaff,
  importantLinks,
  newsItems,
  schemeItems,
  site,
  stats,
} from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Home() {
  const { t, locale, bundle } = useI18n()
  const [tIndex, setTIndex] = useState(0)
  const testimonials = bundle.home.testimonials
  const testimonial = testimonials[tIndex] ?? testimonials[0]

  return (
    <div>
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
          <h2 className="font-display text-xl font-semibold text-slate-900 sm:text-2xl">
            {t('home.carouselTitle')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-slate-600">{t('home.carouselLead')}</p>
          <Link
            to="/gallery"
            className="mt-2 inline-block text-sm font-bold text-orange-600 hover:text-orange-700"
          >
            {t('home.viewFullGallery')} →
          </Link>
        </div>
        <HospitalPhotoCarousel images={hospitalGallery} />
      </div>

      <section className="border-b border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-600">
            {t('home.motto')}
          </p>
          <h1 className="font-display mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {locale === 'mr' ? site.nameMr : site.name}
          </h1>
          <p className="mt-2 text-sm font-bold text-slate-800">
            {locale === 'mr' ? site.parentDeptMr : site.parentDept}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {locale === 'mr' ? site.districtMr : site.district} ·{' '}
            {locale === 'mr' ? site.stateMr : site.state}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">
            {locale === 'mr' ? site.taglineMr : site.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              to="/appointments"
              className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-600"
            >
              {t('home.scheduleVisit')}
            </Link>
            <Link
              to="/staff"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100"
            >
              {t('home.viewAllStaff')}
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100"
            >
              {t('nav.gallery')}
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100"
            >
              {t('home.findDoctor')}
            </Link>
            <Link
              to="/departments"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100"
            >
              {t('home.viewDepartments')}
            </Link>
            <a
              href={`tel:${site.emergencyPhone.replace(/\D/g, '')}`}
              className="inline-flex items-center justify-center rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-800 hover:bg-red-100"
            >
              {t('nav.emergency')}: {site.emergencyPhone}
            </a>
          </div>
          <p className="mt-6 text-xs font-semibold text-slate-500">{t('home.statsIntro')}</p>
          <dl className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.labelKey}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {t(`stats.${s.labelKey}`)}
                </dt>
                <dd className="font-display mt-1 text-2xl font-semibold text-gov-900">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                {t('home.staffSectionTitle')}
              </h2>
              <p className="mt-2 max-w-3xl text-sm text-slate-600">{t('home.staffSectionLead')}</p>
            </div>
            <Link
              to="/staff"
              className="shrink-0 text-sm font-bold text-orange-600 hover:text-orange-700"
            >
              {t('home.viewAllStaff')} →
            </Link>
          </div>
          <div className="mt-8 flex gap-8 overflow-x-auto pb-4 pt-2 scroll-smooth [-webkit-overflow-scrolling:touch]">
            {hospitalStaff.map((person) => (
              <div
                key={person.id}
                className="w-[min(200px,70vw)] shrink-0 text-center"
              >
                <img
                  src={person.photo}
                  alt=""
                  className="mx-auto h-28 w-28 rounded-full border-4 border-orange-100 object-cover shadow-md"
                />
                <p className="mt-4 text-sm font-bold leading-snug text-slate-900">
                  {locale === 'mr' ? person.nameMr : person.name}
                </p>
                <p className="mt-2 text-xs font-semibold leading-snug text-orange-700">
                  {locale === 'mr' ? person.titleMr : person.title}
                </p>
                <a
                  href={`tel:${person.phone.replace(/\s/g, '')}`}
                  className="mt-2 block text-xs font-medium text-gov-800 hover:underline"
                >
                  {person.phone}
                </a>
                <a
                  href={`mailto:${person.email}`}
                  className="mt-1 block truncate text-[11px] text-slate-600 hover:text-gov-800 hover:underline"
                >
                  {person.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              {t('home.aboutTitle')}
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">{t('home.aboutLead')}</p>
            <Link
              to="/about"
              className="mt-6 inline-flex rounded-lg bg-gov-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-gov-900"
            >
              {t('home.readMore')}
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-display text-lg font-semibold text-slate-900">
              {t('home.helplinesSection')}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{t('home.helplinesLead')}</p>
            <ul className="mt-4 divide-y divide-slate-100 text-sm">
              {helplineItems.slice(0, 4).map((h) => (
                <li key={h.id} className="flex items-center justify-between gap-2 py-2 first:pt-0">
                  <span className="text-slate-600">{t(`helplines.${h.labelKey}`)}</span>
                  <a
                    href={`tel:${h.number.replace(/\D/g, '')}`}
                    className="font-mono font-bold text-gov-800 hover:underline"
                  >
                    {h.number}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/emergency"
              className="mt-4 inline-block text-sm font-bold text-red-700 hover:text-red-800"
            >
              {t('home.viewHelplines')} →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                {t('home.schemesTitle')}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{t('home.schemesLead')}</p>
            </div>
            <Link to="/schemes" className="text-sm font-bold text-gov-800 hover:text-gov-900">
              {t('home.viewAll')} →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {schemeItems.slice(0, 4).map((s) => (
              <div
                key={s.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <span className="text-2xl" aria-hidden>
                  {s.icon}
                </span>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  {t(`schemes.items.${s.id}.title`)}
                </p>
                <p className="mt-2 line-clamp-3 text-xs text-slate-600">
                  {t(`schemes.items.${s.id}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              {t('home.pathwaysTitle')}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">{t('home.pathwaysLead')}</p>
          </div>
          <Link to="/departments" className="text-sm font-bold text-gov-800 hover:text-gov-900">
            {t('home.pathwaysLink')} →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.slice(0, 6).map((d) => {
            const copy = getDepartmentCopy(d, locale)
            return (
              <Link
                key={d.id}
                to={`/departments/${d.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-gov-300 hover:shadow-md"
              >
                <span className="text-2xl" aria-hidden>
                  {d.icon}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-slate-900 group-hover:text-gov-900">
                  {copy.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {copy.summary}
                </p>
                <p className="mt-3 text-xs font-bold text-gov-800">{t('home.openDept')} →</p>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                {t('home.testimonialsTitle')}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{t('home.testimonialsLead')}</p>
              <blockquote className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-base leading-relaxed text-slate-800">“{testimonial.quote}”</p>
                <footer className="mt-4 text-sm">
                  <cite className="not-italic font-semibold text-slate-900">{testimonial.author}</cite>
                  <span className="text-slate-500"> — {testimonial.context}</span>
                </footer>
              </blockquote>
              <div className="mt-4 flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setTIndex(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === tIndex ? 'w-8 bg-gov-800' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-2xl border-2 border-gov-200 bg-gradient-to-br from-gov-50 to-white p-6 shadow-sm sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                {t('home.planTitle')}
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-slate-600">
                <li className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gov-800 text-sm font-bold text-white">
                    1
                  </span>
                  <span>
                    <strong className="text-slate-900">{t('home.plan1Title')}</strong> —{' '}
                    {t('home.plan1')}
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gov-800 text-sm font-bold text-white">
                    2
                  </span>
                  <span>
                    <strong className="text-slate-900">{t('home.plan2Title')}</strong> —{' '}
                    {t('home.plan2')}
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gov-800 text-sm font-bold text-white">
                    3
                  </span>
                  <span>
                    <strong className="text-slate-900">{t('home.plan3Title')}</strong> —{' '}
                    {t('home.plan3')}
                  </span>
                </li>
              </ul>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <Link
                  to="/appointments"
                  className="inline-flex flex-1 items-center justify-center rounded-lg bg-gov-800 px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-gov-900"
                >
                  {t('home.bookNow')}
                </Link>
                <Link
                  to="/patient-portal"
                  className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-center text-sm font-bold text-slate-800 hover:bg-slate-50"
                >
                  {t('home.portalLogin')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              {t('home.whatsNew')}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t('home.whatsNewLead')}</p>
            <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-sm">
              {newsItems.map((n) => (
                <li key={n.id}>
                  <Link to="/news" className="block px-5 py-4 transition hover:bg-slate-50">
                    <p className="text-xs font-bold uppercase tracking-wide text-gov-800">
                      {n.category}
                    </p>
                    <p className="mt-1 font-medium text-slate-900">{n.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{n.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/news" className="mt-4 inline-block text-sm font-bold text-gov-800">
              {t('home.allNews')} →
            </Link>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              {t('home.importantLinks')}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t('home.importantLinksLead')}</p>
            <ul className="mt-6 space-y-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              {importantLinks.map((l) => (
                <li key={l.labelKey}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-medium text-gov-900 hover:bg-gov-50"
                  >
                    {t(`links.${l.labelKey}`)}
                    <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-semibold text-slate-900">{t('home.documentsTitle')}</h3>
              <p className="mt-2 text-sm text-slate-600">{t('home.documentsLead')}</p>
              <Link
                to="/documents"
                className="mt-4 inline-flex rounded-lg bg-white px-4 py-2 text-sm font-bold text-gov-900 ring-1 ring-slate-200 hover:bg-slate-50"
              >
                {t('home.goDocuments')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
