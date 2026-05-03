import { Outlet } from 'react-router-dom'
import { AccessibilityToolbar } from './AccessibilityToolbar'
import { Footer } from './Footer'
import { GovernmentTopBar } from './GovernmentTopBar'
import { Header } from './Header'
import { ScrollToTop } from './ScrollToTop'
import { useI18n } from '../i18n/I18nProvider'

export function Layout() {
  const { t } = useI18n()

  return (
    <div className="flex min-h-svh flex-col">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only no-a11y-link focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-gov-900 focus:shadow-lg"
      >
        {t('skip')}
      </a>
      <GovernmentTopBar />
      <Header />
      <main id="main-content" className="flex-1 outline-none" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <AccessibilityToolbar />
    </div>
  )
}
