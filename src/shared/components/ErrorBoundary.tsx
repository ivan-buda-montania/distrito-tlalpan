import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="grid h-svh place-items-center bg-background px-6 text-center">
          <div className="max-w-sm space-y-3.5">
            <div className="mx-auto grid size-13 place-items-center rounded-2xl bg-destructive/10 text-destructive">
              <AlertTriangle className="size-6" />
            </div>
            <h1 className="text-lg font-bold">Algo salió mal</h1>
            <p className="text-[13px] text-muted-foreground">
              Ocurrió un error inesperado en la aplicación. Puedes intentar recargar la página.
            </p>
            <Button onClick={() => window.location.reload()}>Recargar</Button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
