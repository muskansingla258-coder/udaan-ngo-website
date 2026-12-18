import React from 'react';
import { RefreshCw } from 'lucide-react';
import '../pages/NotFound.css';

/**
 * ErrorBoundary
 * Catches JavaScript errors thrown while rendering any page below it
 * (including a lazy-loaded page chunk that fails to download) and shows a
 * friendly message instead of a blank white screen.
 *
 * Note: Error boundaries must be class components - React has no hook
 * equivalent of getDerivedStateFromError / componentDidCatch yet.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  // Called when a child throws: switch to the fallback UI
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  // Good place to log errors (to the console here, or to a logging service)
  componentDidCatch(error, errorInfo) {
    console.error('Udaan page crashed:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    // Re-uses the existing 404 page styles so the design stays consistent
    return (
      <main className="not-found-page" role="alert">
        <div className="container not-found-container">
          <span className="not-found-code">Oops</span>
          <h1 className="not-found-title">Something went wrong</h1>
          <p className="not-found-desc">
            This section could not be loaded. Please check your internet connection and try again.
          </p>
          <div className="not-found-actions">
            <button type="button" className="btn-primary" onClick={this.handleRetry}>
              <RefreshCw size={18} /> Try Again
            </button>
            <a href="/" className="btn-outline">
              Return to Homepage
            </a>
          </div>
        </div>
      </main>
    );
  }
}
