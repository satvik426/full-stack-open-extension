import { Component } from 'react'
import { Alert, AlertTitle, Paper, Typography } from '@mui/material'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Paper sx={{ mt: 3, p: 3 }}>
          <Alert severity="error">
            <AlertTitle>Something went wrong</AlertTitle>
            <Typography variant="body2">
              An error occurred while rendering this view (
              {this.state.errorMessage}).
            </Typography>
          </Alert>
        </Paper>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
