import { useEffect, useState } from 'react'
import { useA11y } from '../a11y/AccessibilityProvider'
import { useI18n } from '../i18n/I18nProvider'

export function AccessibilityToolbar() {
  const { t } = useI18n()
  const a = useA11y()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setOpen(true)
    window.addEventListener('open-a11y-toolbar', h)
    return () => window.removeEventListener('open-a11y-toolbar', h)
  }, [])

  const btn =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-50'

  return (
    <div className="fixed bottom-4 left-4 z-[60] flex max-w-sm flex-col items-start gap-2 sm:bottom-6 sm:left-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-gov-800 bg-gov-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-gov-800"
        aria-expanded={open}
        aria-controls="a11y-panel"
      >
        <span className="text-lg" aria-hidden>
          ♿
        </span>
        {open ? t('a11y.close') : t('a11y.open')}
      </button>

      {open && (
        <div
          id="a11y-panel"
          className="w-full max-h-[70vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl"
        >
          <p className="border-b border-slate-100 pb-2 font-semibold text-slate-900">
            {t('a11y.title')}
          </p>
          <div className="mt-3 grid gap-2">
            <button
              type="button"
              className={btn}
              onClick={() => a.setHighContrast(true)}
            >
              {t('a11y.highContrast')}
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => a.setHighContrast(false)}
            >
              {t('a11y.normalContrast')}
            </button>
            <button type="button" className={btn} onClick={a.toggleHighlightLinks}>
              {t('a11y.highlightLinks')}
            </button>
            <button type="button" className={btn} onClick={a.toggleInvert}>
              {t('a11y.invert')}
            </button>
            <button type="button" className={btn} onClick={a.incFont}>
              {t('a11y.fontInc')}
            </button>
            <button type="button" className={btn} onClick={a.decFont}>
              {t('a11y.fontDec')}
            </button>
            <button type="button" className={btn} onClick={a.resetFont}>
              {t('a11y.fontReset')}
            </button>
            <button type="button" className={btn} onClick={a.toggleWideText}>
              {t('a11y.textSpacing')}
            </button>
            <button type="button" className={btn} onClick={a.toggleLooseLines}>
              {t('a11y.lineHeight')}
            </button>
            <button type="button" className={btn} onClick={a.toggleHideImages}>
              {t('a11y.hideImages')}
            </button>
            <button type="button" className={btn} onClick={a.toggleBigCursor}>
              {t('a11y.bigCursor')}
            </button>
            <button
              type="button"
              className="mt-1 w-full rounded-lg border border-red-200 bg-red-50 py-2 text-sm font-semibold text-red-800 hover:bg-red-100"
              onClick={a.resetAll}
            >
              {t('a11y.resetAll')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
