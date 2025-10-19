import React from 'react';
import { Typography, Button, Box } from '@mui/material';
import { ErrorOutline } from '@mui/icons-material';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by boundary:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: 4,
            backgroundColor: '#000000',
            color: '#ffffff',
          }}
        >
          <ErrorOutline sx={{ fontSize: 80, color: '#1d6d5b', mb: 3 }} />
          
          <Typography variant="h4" className="font-heading font-bold mb-4 text-white">
            Oops! Something went wrong
          </Typography>
          
          <Typography variant="body1" className="font-body text-gray-300 mb-6 text-center max-w-md">
            We're sorry, but something unexpected happened. Please try refreshing the page.
          </Typography>
          
          <Button
            variant="contained"
            onClick={() => window.location.reload()}
            className="bg-primary hover:bg-primary-dark text-white"
            sx={{
              backgroundColor: '#1d6d5b',
              '&:hover': {
                backgroundColor: '#0f4a3a',
              },
            }}
          >
            Refresh Page
          </Button>
          
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <Box sx={{ mt: 4, p: 2, backgroundColor: '#2a2a2a', borderRadius: 2, maxWidth: '80%' }}>
              <Typography variant="h6" className="font-heading text-red-400 mb-2">
                Error Details (Development Only):
              </Typography>
              <Typography variant="body2" className="font-body text-gray-300 mb-2">
                {this.state.error.toString()}
              </Typography>
              <Typography variant="body2" className="font-body text-gray-300">
                {this.state.errorInfo.componentStack}
              </Typography>
            </Box>
          )}
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
