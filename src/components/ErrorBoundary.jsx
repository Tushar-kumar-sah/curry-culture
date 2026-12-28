import { Component } from 'react';

/**
 * Catches unexpected runtime errors so the site never renders a blank white screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('UI ErrorBoundary caught:', error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] bg-[#FDFBF7] text-[#1A1412] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-[28px] border border-[#ECE2D4] shadow-xl p-8 text-center space-y-4">
            <img
              src="/images/logo-transparent.png"
              alt="The Curry Culture"
              className="h-14 w-auto mx-auto object-contain"
            />
            <h2 className="font-serif-display text-2xl font-bold text-[#1A1412]">
              Something went wrong
            </h2>
            <p className="text-sm text-[#665B53] leading-relaxed">
              This section hit a temporary rendering issue. Try reloading the view or returning home.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleRetry}
                className="px-5 py-2.5 rounded-full bg-[#C4161C] hover:bg-[#9F1217] text-white text-xs font-bold cursor-pointer"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={() => {
                  window.location.href = '/';
                }}
                className="px-5 py-2.5 rounded-full bg-[#FAF5EC] hover:bg-[#EDE2D0] text-[#1A1412] border border-[#E6DAC8] text-xs font-bold cursor-pointer"
              >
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
