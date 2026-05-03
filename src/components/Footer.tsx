import { Link } from 'react-router-dom'
import { helplineItems, importantLinks, site } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

export function Footer() {
  const { t, locale } = useI18n()
  const dept = locale === 'mr' ? site.nameMr : site.name

  return (
    <footer className="border-t-4 border-gov-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-semibold text-white">{dept}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{t('footer.developedBy')}</p>
            <p className="mt-4 text-sm text-slate-400">{site.address}</p>
            <p className="mt-2 text-sm text-slate-400">{site.hours}</p>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {t('footer.helplinesTitle')}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {helplineItems.map((h) => (
                <li key={h.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-slate-400">{t(`helplines.${h.labelKey}`)}</span>
                  <a
                    href={`tel:${h.number.replace(/\D/g, '')}`}
                    className="font-mono font-semibold text-white hover:text-hospital-300"
                  >
                    {h.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {t('footer.quickLinks')}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li>
                <Link to="/staff" className="hover:text-white">
                  {t('nav.staff')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white">
                  {t('nav.gallery')}
                </Link>
              </li>
              <li>
                <Link to="/schemes" className="hover:text-white">
                  {t('nav.schemes')}
                </Link>
              </li>
              <li>
                <Link to="/documents" className="hover:text-white">
                  {t('nav.documents')}
                </Link>
              </li>
              <li>
                <Link to="/citizen" className="hover:text-white">
                  {t('footer.grievance')}
                </Link>
              </li>
              <li>
                <Link to="/appointments" className="hover:text-white">
                  {t('nav.appointments')}
                </Link>
              </li>
              <li>
                <Link to="/patient-portal" className="hover:text-white">
                  {t('nav.portal')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  {t('footer.feedback')}
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
              {t('footer.importantLinks')}
            </p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {importantLinks.map((l) => (
                <li key={l.labelKey}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-hospital-300 hover:text-white"
                  >
                    {t(`links.${l.labelKey}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {t('footer.ownedBy')}: {dept}. {t('common.demoNote')}
          </p>
          <div className="flex flex-wrap gap-4">
            <span>{t('footer.policies')}</span>
            <span>{t('footer.privacy')}</span>
            <span>{t('footer.charter')}</span>
            <span>{t('footer.rti')}</span>
            <span>
              {t('footer.lastUpdated')}: {new Date().toLocaleDateString(locale === 'mr' ? 'mr-IN' : 'en-IN')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
