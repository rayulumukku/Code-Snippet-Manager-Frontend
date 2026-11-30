import React from 'react';
import { FiAlertTriangle, FiRefreshCw, FiHome } from 'react-icons/fi';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = (import.meta.env.BASE_URL || '/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-white dark:bg-black transition-colors duration-150">
          <div className="max-w-md w-full bg-white dark:bg-[#0f0f10] rounded-2xl p-8 text-center border border-black/[0.08] dark:border-white/[0.12] animate-fade-in-up">
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-red-50/80 dark:bg-red-950/30 text-[#dc2626] dark:text-[#e5484d] flex items-center justify-center">
              <FiAlertTriangle className="w-6 h-6" />
            </div>

            <h1 className="text-xl font-medium text-black dark:text-white mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
              An unexpected error occurred while rendering this page.
            </p>

            {this.state.error?.message && (
              <div className="mb-6 p-3 bg-red-50/50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-lg text-left overflow-auto max-h-32">
                <p className="text-xs font-mono text-[#dc2626] dark:text-[#e5484d] break-words">
                  {this.state.error.message}
                </p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto btn-primary inline-flex items-center justify-center gap-2 text-sm"
              >
                <FiRefreshCw className="w-4 h-4" />
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleReset}
                className="w-full sm:w-auto btn-secondary inline-flex items-center justify-center gap-2 text-sm"
              >
                <FiHome className="w-4 h-4" />
                Back to Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
