import {Component, type ErrorInfo, type ReactNode} from 'react';
import {PhoneCall, RefreshCw} from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Aditya Service Centre render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EAF4FF] text-[#0B2F59] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#CFE0F5] rounded-2xl p-8 text-center shadow-[0_4px_20px_rgba(11,47,89,0.08)]">
            <h1 className="text-2xl font-bold text-[#0B2F59]">
              Aditya Service Centre
            </h1>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Something interrupted the page view. Please reload the page or call us directly for home appliance repair in Patna.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => {
                  window.location.hash = '';
                  window.location.reload();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Reload Page</span>
              </button>
              <a
                href="tel:+918114543446"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call 8114543446</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
