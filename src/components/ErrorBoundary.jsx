import React from 'react';
import { FaExclamationTriangle, FaRedo, FaHome, FaBug } from 'react-icons/fa';
import './ErrorBoundary.css';

/**
 * Professional Error Boundary Component
 * Fängt JavaScript-Fehler in der gesamten Komponenten-Hierarchie ab
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      errorId: `ERR_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details for debugging
    console.error('🚨 Error Boundary caught an error:', error, errorInfo);
    
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // In a real app, you would log this to an error reporting service
    // like Sentry, LogRocket, or Bugsnag
    this.logErrorToService(error, errorInfo);
  }

  logErrorToService = (error, errorInfo) => {
    // Simulate error logging service
    const errorReport = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
      errorId: this.state.errorId
    };

    console.log('📊 Error logged to service:', errorReport);
    
    // Here you would typically send to your error tracking service:
    // Sentry.captureException(error, { contexts: { errorInfo } });
  };

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      errorId: null
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      const { error, errorInfo, errorId } = this.state;
      const isProduction = process.env.NODE_ENV === 'production';

      return (
        <div className="error-boundary">
          <div className="error-boundary-container">
            
            {/* Error Icon & Title */}
            <div className="error-boundary-header">
              <div className="error-icon">
                <FaExclamationTriangle />
              </div>
              <h1 className="error-title">Oops! Etwas ist schiefgelaufen</h1>
              <p className="error-subtitle">
                Keine Sorge, das passiert manchmal. Wir arbeiten daran, das Problem zu beheben.
              </p>
            </div>

            {/* Error ID */}
            <div className="error-id">
              <strong>Fehler-ID:</strong> {errorId}
            </div>

            {/* Action Buttons */}
            <div className="error-actions">
              <button 
                onClick={this.handleRetry}
                className="error-button primary"
              >
                <FaRedo /> Erneut versuchen
              </button>
              
              <button 
                onClick={this.handleReload}
                className="error-button secondary"
              >
                Seite neu laden
              </button>
              
              <button 
                onClick={this.handleGoHome}
                className="error-button outline"
              >
                <FaHome /> Zur Startseite
              </button>
            </div>

            {/* Report Issue */}
            <div className="error-report">
              <p>
                <FaBug /> Wenn das Problem weiterhin besteht, melde es uns bitte mit der Fehler-ID: 
                <code>{errorId}</code>
              </p>
            </div>

            {/* Development Error Details (nur in Development) */}
            {!isProduction && (
              <details className="error-details">
                <summary>🔧 Entwickler-Informationen (nur im Development-Modus)</summary>
                <div className="error-stack">
                  <h3>Error Message:</h3>
                  <pre>{error && error.toString()}</pre>
                  
                  <h3>Component Stack:</h3>
                  <pre>{errorInfo.componentStack}</pre>
                  
                  <h3>Error Stack:</h3>
                  <pre>{error && error.stack}</pre>
                </div>
              </details>
            )}

          </div>
        </div>
      );
    }

    // Render children normally when there's no error
    return this.props.children;
  }
}

/**
 * Hook-based Error Boundary für funktionale Komponenten
 * Verwendung: const [error, resetError] = useErrorHandler();
 */
export const useErrorHandler = () => {
  const [error, setError] = React.useState(null);

  const resetError = () => setError(null);

  React.useEffect(() => {
    if (error) {
      console.error('🚨 Error caught by useErrorHandler:', error);
    }
  }, [error]);

  const errorHandler = React.useCallback((error, errorInfo) => {
    setError({ error, errorInfo });
  }, []);

  return [error, resetError, errorHandler];
};

/**
 * Simple Error Fallback Component
 * Für kleinere Fehler in spezifischen Komponenten
 */
export const ErrorFallback = ({ error, resetError, errorMessage }) => {
  return (
    <div className="error-fallback">
      <div className="error-fallback-content">
        <FaExclamationTriangle className="error-fallback-icon" />
        <h3>Etwas ist schiefgelaufen</h3>
        <p>{errorMessage || "Ein unerwarteter Fehler ist aufgetreten."}</p>
        <button onClick={resetError} className="error-button small">
          <FaRedo /> Erneut versuchen
        </button>
      </div>
    </div>
  );
};

export default ErrorBoundary; 