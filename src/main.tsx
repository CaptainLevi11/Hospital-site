import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AccessibilityProvider } from './a11y/AccessibilityProvider'
import { ErrorBoundary } from './components/ErrorBoundary'
import { I18nProvider } from './i18n/I18nProvider'
import { logError } from './lib/errorLog'
import './index.css'
import App from './App.tsx'

function registerGlobalErrorLogging(): void {
  window.addEventListener('error', (ev) => {
    const where = ev.filename ? ` @ ${ev.filename}:${ev.lineno}:${ev.colno}` : ''
    const err =
      ev.error instanceof Error
        ? ev.error
        : new Error((ev.message || 'Script error') + where)
    logError('window.error', err)
  })
  window.addEventListener('unhandledrejection', (ev) => {
    logError('window.unhandledrejection', ev.reason)
  })
}

registerGlobalErrorLogging()

const rootEl = document.getElementById('root')
if (!rootEl) {
  logError('main', new Error('Missing #root element'))
} else {
  try {
    createRoot(rootEl).render(
      <StrictMode>
        <BrowserRouter>
          <I18nProvider>
            <ErrorBoundary>
              <AccessibilityProvider>
                <App />
              </AccessibilityProvider>
            </ErrorBoundary>
          </I18nProvider>
        </BrowserRouter>
      </StrictMode>,
    )
  } catch (e) {
    logError('createRoot.render', e)
    throw e
  }
}
