import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type A11yState = {
  highContrast: boolean
  fontStep: number
  highlightLinks: boolean
  invert: boolean
  hideImages: boolean
  bigCursor: boolean
  wideText: boolean
  looseLines: boolean
}

const defaultState: A11yState = {
  highContrast: false,
  fontStep: 0,
  highlightLinks: false,
  invert: false,
  hideImages: false,
  bigCursor: false,
  wideText: false,
  looseLines: false,
}

type A11yContextValue = A11yState & {
  setHighContrast: (v: boolean) => void
  toggleHighlightLinks: () => void
  toggleInvert: () => void
  incFont: () => void
  decFont: () => void
  resetFont: () => void
  toggleHideImages: () => void
  toggleBigCursor: () => void
  toggleWideText: () => void
  toggleLooseLines: () => void
  resetAll: () => void
}

const A11yContext = createContext<A11yContextValue | null>(null)

function applyToRoot(state: A11yState) {
  const root = document.documentElement
  const scale = 1 + state.fontStep * 0.08
  root.style.setProperty('--a11y-font-scale', String(scale))
  root.classList.toggle('a11y-high-contrast', state.highContrast)
  root.classList.toggle('a11y-highlight-links', state.highlightLinks)
  root.classList.toggle('a11y-invert', state.invert)
  root.classList.toggle('a11y-hide-img', state.hideImages)
  root.classList.toggle('a11y-big-cursor', state.bigCursor)
  root.classList.toggle('a11y-wide-text', state.wideText)
  root.classList.toggle('a11y-loose-lines', state.looseLines)
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<A11yState>(defaultState)

  useEffect(() => {
    applyToRoot(state)
  }, [state])

  const setHighContrast = useCallback((highContrast: boolean) => {
    setState((s) => ({ ...s, highContrast }))
  }, [])

  const toggleHighlightLinks = useCallback(() => {
    setState((s) => ({ ...s, highlightLinks: !s.highlightLinks }))
  }, [])

  const toggleInvert = useCallback(() => {
    setState((s) => ({ ...s, invert: !s.invert }))
  }, [])

  const incFont = useCallback(() => {
    setState((s) => ({ ...s, fontStep: Math.min(4, s.fontStep + 1) }))
  }, [])

  const decFont = useCallback(() => {
    setState((s) => ({ ...s, fontStep: Math.max(-2, s.fontStep - 1) }))
  }, [])

  const resetFont = useCallback(() => {
    setState((s) => ({ ...s, fontStep: 0 }))
  }, [])

  const toggleHideImages = useCallback(() => {
    setState((s) => ({ ...s, hideImages: !s.hideImages }))
  }, [])

  const toggleBigCursor = useCallback(() => {
    setState((s) => ({ ...s, bigCursor: !s.bigCursor }))
  }, [])

  const toggleWideText = useCallback(() => {
    setState((s) => ({ ...s, wideText: !s.wideText }))
  }, [])

  const toggleLooseLines = useCallback(() => {
    setState((s) => ({ ...s, looseLines: !s.looseLines }))
  }, [])

  const resetAll = useCallback(() => {
    setState(defaultState)
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      setHighContrast,
      toggleHighlightLinks,
      toggleInvert,
      incFont,
      decFont,
      resetFont,
      toggleHideImages,
      toggleBigCursor,
      toggleWideText,
      toggleLooseLines,
      resetAll,
    }),
    [
      state,
      setHighContrast,
      toggleHighlightLinks,
      toggleInvert,
      incFont,
      decFont,
      resetFont,
      toggleHideImages,
      toggleBigCursor,
      toggleWideText,
      toggleLooseLines,
      resetAll,
    ],
  )

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>
}

export function useA11y(): A11yContextValue {
  const ctx = useContext(A11yContext)
  if (!ctx) throw new Error('useA11y must be used within AccessibilityProvider')
  return ctx
}
