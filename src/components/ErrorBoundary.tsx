import { Component, type ErrorInfo, type ReactNode } from 'react'
import { logError, logWarn } from '../lib/errorLog'

type Props = { children: ReactNode }

type State = { hasError: boolean; error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logError('ErrorBoundary.react', error)
    if (info.componentStack) {
      logWarn('ErrorBoundary.stack', info.componentStack.trim())
    }
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <p className="text-sm font-semibold text-red-600">Something went wrong</p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-slate-900">Application error</h1>
          <p className="mt-4 text-slate-600">
            The page crashed. You can reload, or open the browser console — errors are also stored in{' '}
            <code className="rounded bg-slate-100 px-1 text-sm">window.__GRH_ERROR_LOG__</code>.
          </p>
          <button
            type="button"
            className="mt-8 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
