import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App render error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A0A0D] px-6 text-[#F4F4F6]">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#121218] p-6 text-center shadow-2xl">
          <h1 className="text-lg font-semibold text-white">Something went wrong</h1>
          <p className="mt-2 text-sm text-zinc-400">
            OpenUltron ran into an unexpected display error. Reload to continue safely — your local reminders and memory remain intact.
          </p>
          {this.state.message && (
            <p className="mt-3 rounded-xl border border-white/[0.08] bg-black/30 px-3 py-2 text-xs text-zinc-300 break-words">
              {this.state.message}
            </p>
          )}
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-rose-600 px-5 text-sm font-semibold text-white hover:bg-rose-500 transition-colors cursor-pointer"
          >
            Reload app
          </button>
        </div>
      </div>
    );
  }
}
