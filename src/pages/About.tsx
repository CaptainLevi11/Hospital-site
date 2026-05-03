import { Link } from 'react-router-dom'
import { site, stats } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function About() {
  const { t, locale, bundle } = useI18n()
  const deptName = locale === 'mr' ? site.nameMr : site.name
  const heading = t('pages.aboutHeading').replace('{name}', deptName)

  return (
    <div>
      <section className="border-b border-slate-200 bg-gradient-to-b from-hospital-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {heading}
          </h1>
          <p className="mt-4 text-sm font-semibold text-orange-700">
            {locale === 'mr' ? site.parentDeptMr : site.parentDept}
          </p>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-600">
            {locale === 'mr'
              ? `${site.taglineMr} बाह्य रुग्ण, आपत्कालीन सेवा व पाठपुरावा कार्यक्रम खुलताबाद तालुका व आसपासच्या गावांना महाराष्ट्र सार्वजनिक आरोग्य चौकटीत पुरवतो.`
              : `${site.tagline} We provide OPD, emergency care, and outreach for Khultabad taluka and neighbouring villages under the Maharashtra public health system.`}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/departments"
              className="rounded-xl bg-hospital-600 px-5 py-3 text-sm font-semibold text-white hover:bg-hospital-700"
            >
              {t('pages.exploreServices')}
            </Link>
            <Link
              to="/contact"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              {t('pages.contactLeadership')}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-display text-3xl font-semibold text-slate-900">{t('pages.aboutByNumbers')}</h2>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.labelKey} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <dt className="text-sm font-medium text-slate-500">{t(`stats.${s.labelKey}`)}</dt>
              <dd className="font-display mt-2 text-3xl font-semibold text-hospital-800">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <h2 className="font-display text-3xl font-semibold text-slate-900">{t('pages.valuesTitle')}</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {bundle.about.values.map((v, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-3 text-slate-600">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
