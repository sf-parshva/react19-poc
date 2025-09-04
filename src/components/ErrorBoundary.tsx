import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean; message?: string }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: unknown): State {
    return { hasError: true, message: error instanceof Error ? error.message : String(error) }
  }

  componentDidCatch(error: unknown): void {
    console.error('ErrorBoundary caught', error)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div role="alert" style={{ padding: 16, background: '#fde7e9', borderRadius: 8 }}>
          <strong>Something went wrong.</strong>
          <div style={{ marginTop: 8 }}>{this.state.message}</div>
          <button style={{ marginTop: 8 }} onClick={() => this.setState({ hasError: false })}>
            Dismiss
          </button>
        </div>
      )
    }
    return this.props.children
  }
}


