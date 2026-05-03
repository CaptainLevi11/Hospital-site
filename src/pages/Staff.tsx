import { hospitalStaff } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Staff() {
  const { locale, t } = useI18n()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-600">{t('nav.staff')}</p>
        <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-slate-900">
          {t('home.staffSectionTitle')}
        </h1>
        <p className="mt-4 max-w-3xl text-slate-600">{t('home.staffSectionLead')}</p>
      </header>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {hospitalStaff.map((person) => {
          const name = locale === 'mr' ? person.nameMr : person.name
          const title = locale === 'mr' ? person.titleMr : person.title
          const info = locale === 'mr' ? person.infoMr : person.info
          return (
            <li
              key={person.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex flex-col items-center bg-slate-50 px-6 pt-8 pb-6 text-center">
                <img
                  src={person.photo}
                  alt=""
                  className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md"
                />
                <h2 className="font-display mt-4 text-lg font-bold text-slate-900">{name}</h2>
                <p className="mt-1 text-sm font-semibold text-orange-700">{title}</p>
              </div>
              <div className="flex flex-1 flex-col gap-3 border-t border-slate-100 px-6 py-5 text-sm">
                <p className="leading-relaxed text-slate-600">{info}</p>
                <div className="mt-auto space-y-1 border-t border-slate-100 pt-4 text-slate-800">
                  <p>
                    <span className="font-semibold text-slate-500">Phone: </span>
                    <a href={`tel:${person.phone.replace(/\s/g, '')}`} className="text-gov-800 hover:underline">
                      {person.phone}
                    </a>
                  </p>
                  <p className="break-all">
                    <span className="font-semibold text-slate-500">Email: </span>
                    <a href={`mailto:${person.email}`} className="text-gov-800 hover:underline">
                      {person.email}
                    </a>
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
