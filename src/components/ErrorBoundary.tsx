import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('DOCMAC ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F2EB] text-[#111111] flex items-center justify-center px-6">
          <div className="max-w-lg w-full border border-[#111111]/15 bg-white p-10">
            <p className="text-xs font-mono-tech uppercase tracking-[0.18em] text-[#A00000] mb-3">
              DOCMAC Digital Studio
            </p>
            <h1 className="text-2xl font-editorial mb-4">
              Đã xảy ra sự cố tạm thời / Temporary Interruption
            </h1>
            <p className="text-sm text-[#444444] leading-relaxed mb-6 break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/';
              }}
              className="px-6 py-3 bg-[#111111] text-white text-xs tracking-widest uppercase hover:bg-[#A00000] transition-colors cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
