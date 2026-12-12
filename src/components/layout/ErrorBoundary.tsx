import { Component, type ErrorInfo, type ReactNode } from 'react'

import { BASE_PATH } from '../../content/site'

type Props = { children: ReactNode }
type State = { hasError: boolean }

/** Last-resort boundary so a render error never leaves a blank page. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled application error', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory-50 px-6">
        <div className="max-w-lg text-center">
          <p className="text-sm font-medium text-gold-700">SAFAC</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-navy-900">Something went wrong.</h1>
          <p className="mt-4 text-muted">The page could not be displayed. Please reload, or return to the home page.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => window.location.reload()}
              className="rounded-full bg-navy-900 px-6 py-3 text-sm font-medium text-ivory-50 hover:bg-navy-800"
            >
              Reload the page
            </button>
            <a
              href={BASE_PATH}
              className="rounded-full border border-navy-900/25 px-6 py-3 text-sm font-medium text-navy-900 hover:bg-navy-900 hover:text-ivory-50"
            >
              Go to the home page
            </a>
          </div>
        </div>
      </div>
    )
  }
}
