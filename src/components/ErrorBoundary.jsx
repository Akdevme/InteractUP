import { Component } from 'react'
import ErrorPage from '../pages/ErrorPage'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorPage
          code="500"
          message={this.state.error?.message || 'An unexpected runtime error occurred.'}
          onRetry={() => {
            this.setState({ hasError: false, error: null })
            window.location.href = '/'
          }}
        />
      )
    }
    return this.props.children
  }
}
