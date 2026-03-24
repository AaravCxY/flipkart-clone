import { Component } from 'react';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';
import './ErrorBoundary.css';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="eb">
          <div className="eb__card">
            <div className="eb__icon">
              <FiAlertTriangle />
            </div>
            <h2 className="eb__title">Something went wrong</h2>
            <p className="eb__message">
              {this.state.error?.message || 'An unexpected error occurred. Please try again.'}
            </p>
            <button className="eb__retry" onClick={this.handleRetry}>
              <FiRefreshCw /> Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
