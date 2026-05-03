import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { branding, site } from '../data/content'
import { useI18n } from '../i18n/I18nProvider'

const navOrange =
  'px-3 py-2.5 text-xs font-bold uppercase tracking-wide lg:text-[13px]'

const summaryBase = `${navOrange} flex cursor-pointer list-none items-center gap-1 border-0 bg-transparent text-slate-800 hover:bg-slate-200 [&::-webkit-details-marker]:hidden`

const dropPanel =
  'absolute left-0 top-full z-[70] min-w-[220px] rounded-b-lg border border-slate-200 bg-white py-1 shadow-lg'

const subLink =
  'block px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-orange-50 hover:text-orange-900'

export function Header() {
  const { t, locale } = useI18n()
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const hospitalName = locale === 'mr' ? site.nameMr : site.name
  const phdLine = locale === 'mr' ? site.parentDeptMr : site.parentDept

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      navOrange,
      isActive ? 'bg-[#ea580c] text-white shadow-sm' : 'text-slate-800 hover:bg-slate-200',
    ].join(' ')

  const careActive =
    ['/departments', '/doctors', '/appointments', '/staff'].some((p) => pathname.startsWith(p)) &&
    pathname !== '/'
  const mediaActive = ['/gallery', '/news'].some((p) => pathname.startsWith(p))
  const infoActive = ['/schemes', '/documents', '/citizen', '/patient-portal'].some((p) =>
    pathname.startsWith(p),
  )

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-start justify-between gap-4">
          <Link
            to="/"
            className="flex min-w-0 flex-1 items-start gap-3 text-left no-a11y-link"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={branding.emblemSrc}
              alt=""
              className="h-16 w-auto shrink-0 object-contain sm:h-[4.5rem]"
              width={72}
              height={86}
            />
            <div className="min-w-0 leading-tight">
              <p className="text-[10px] font-semibold text-slate-600 sm:text-xs">
                {branding.satyameva}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl">
                {hospitalName}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wide text-orange-600 sm:text-xs">
                {phdLine}
              </p>
              <p className="mt-1 text-[11px] text-slate-600 sm:text-xs">
                {locale === 'mr' ? site.districtMr : site.district} ·{' '}
                {locale === 'mr' ? site.stateMr : site.state}
              </p>
            </div>
          </Link>

          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <img
              src={branding.phdLogoSrc}
              alt={t('aria.phdLogo')}
              className="h-14 w-14 rounded-full border border-slate-200 object-cover"
              width={56}
              height={56}
            />
            <img
              src={branding.stateSealSrc}
              alt=""
              className="h-14 w-14 rounded-full border border-amber-200 object-cover"
              width={56}
              height={56}
            />
          </div>

          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">{t('aria.menu')}</span>
            {mobileOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Desktop: compact menu with dropdown boxes */}
      <div className="hidden border-t border-slate-200 bg-slate-100 lg:block">
        <nav
          className="mx-auto flex max-w-6xl items-stretch"
          aria-label="Primary"
        >
          <NavLink to="/" className={navLinkClass} end>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            {t('nav.about')}
          </NavLink>

          <details className="group relative">
            <summary
              className={`${summaryBase} ${careActive ? 'bg-[#ea580c] text-white' : ''}`}
            >
              {t('nav.menuCare')} <span aria-hidden className="text-[10px]">▾</span>
            </summary>
            <div className={dropPanel}>
              <NavLink to="/departments" className={subLink}>
                {t('nav.departments')}
              </NavLink>
              <NavLink to="/doctors" className={subLink}>
                {t('nav.doctors')}
              </NavLink>
              <NavLink to="/appointments" className={subLink}>
                {t('nav.appointments')}
              </NavLink>
              <NavLink to="/staff" className={subLink}>
                {t('nav.staff')}
              </NavLink>
            </div>
          </details>

          <details className="group relative">
            <summary
              className={`${summaryBase} ${mediaActive ? 'bg-[#ea580c] text-white' : ''}`}
            >
              {t('nav.menuMedia')} <span aria-hidden className="text-[10px]">▾</span>
            </summary>
            <div className={dropPanel}>
              <NavLink to="/gallery" className={subLink}>
                {t('nav.gallery')}
              </NavLink>
              <NavLink to="/news" className={subLink}>
                {t('nav.media')}
              </NavLink>
            </div>
          </details>

          <details className="group relative">
            <summary
              className={`${summaryBase} ${infoActive ? 'bg-[#ea580c] text-white' : ''}`}
            >
              {t('nav.menuInfo')} <span aria-hidden className="text-[10px]">▾</span>
            </summary>
            <div className={dropPanel}>
              <NavLink to="/schemes" className={subLink}>
                {t('nav.schemes')}
              </NavLink>
              <NavLink to="/documents" className={subLink}>
                {t('nav.documents')}
              </NavLink>
              <NavLink to="/citizen" className={subLink}>
                {t('nav.citizen')}
              </NavLink>
              <NavLink to="/patient-portal" className={subLink}>
                {t('nav.portal')}
              </NavLink>
            </div>
          </details>

          <NavLink to="/contact" className={navLinkClass}>
            {t('nav.contact')}
          </NavLink>

          <Link
            to="/emergency"
            className={`${navOrange} ml-auto border-l border-slate-200 bg-red-50 text-red-800 hover:bg-red-100`}
          >
            {t('nav.emergency')}
          </Link>
        </nav>
      </div>

      {/* Mobile / tablet flyout */}
      {mobileOpen && (
        <div id="mobile-nav" className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? 'rounded-lg bg-orange-500 px-3 py-2.5 text-sm font-medium text-white' : 'rounded-lg px-3 py-2.5 text-sm text-slate-800 hover:bg-slate-50'
              }
              end
              onClick={() => setMobileOpen(false)}
            >
              {t('nav.home')}
            </NavLink>
            <NavLink
              to="/about"
              className="rounded-lg px-3 py-2.5 text-sm text-slate-800 hover:bg-slate-50"
              onClick={() => setMobileOpen(false)}
            >
              {t('nav.about')}
            </NavLink>
            <p className="px-3 pt-2 text-[11px] font-bold uppercase text-slate-500">{t('nav.menuCare')}</p>
            {(['/departments', '/doctors', '/appointments', '/staff'] as const).map((path) => (
              <NavLink
                key={path}
                to={path}
                className="rounded-lg px-3 py-2.5 pl-5 text-sm text-slate-800 hover:bg-slate-50"
                onClick={() => setMobileOpen(false)}
              >
                {path === '/departments' && t('nav.departments')}
                {path === '/doctors' && t('nav.doctors')}
                {path === '/appointments' && t('nav.appointments')}
                {path === '/staff' && t('nav.staff')}
              </NavLink>
            ))}
            <p className="px-3 pt-2 text-[11px] font-bold uppercase text-slate-500">{t('nav.menuMedia')}</p>
            <NavLink to="/gallery" className="rounded-lg px-3 py-2.5 pl-5 text-sm hover:bg-slate-50" onClick={() => setMobileOpen(false)}>
              {t('nav.gallery')}
            </NavLink>
            <NavLink to="/news" className="rounded-lg px-3 py-2.5 pl-5 text-sm hover:bg-slate-50" onClick={() => setMobileOpen(false)}>
              {t('nav.media')}
            </NavLink>
            <p className="px-3 pt-2 text-[11px] font-bold uppercase text-slate-500">{t('nav.menuInfo')}</p>
            <NavLink to="/schemes" className="rounded-lg px-3 py-2.5 pl-5 text-sm hover:bg-slate-50" onClick={() => setMobileOpen(false)}>
              {t('nav.schemes')}
            </NavLink>
            <NavLink to="/documents" className="rounded-lg px-3 py-2.5 pl-5 text-sm hover:bg-slate-50" onClick={() => setMobileOpen(false)}>
              {t('nav.documents')}
            </NavLink>
            <NavLink to="/citizen" className="rounded-lg px-3 py-2.5 pl-5 text-sm hover:bg-slate-50" onClick={() => setMobileOpen(false)}>
              {t('nav.citizen')}
            </NavLink>
            <NavLink to="/patient-portal" className="rounded-lg px-3 py-2.5 pl-5 text-sm hover:bg-slate-50" onClick={() => setMobileOpen(false)}>
              {t('nav.portal')}
            </NavLink>
            <NavLink to="/contact" className="rounded-lg px-3 py-2.5 text-sm hover:bg-slate-50" onClick={() => setMobileOpen(false)}>
              {t('nav.contact')}
            </NavLink>
            <Link
              to="/emergency"
              className="mt-2 rounded-lg bg-red-50 px-3 py-2.5 text-center text-sm font-semibold text-red-800"
              onClick={() => setMobileOpen(false)}
            >
              {t('nav.emergency')}
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
