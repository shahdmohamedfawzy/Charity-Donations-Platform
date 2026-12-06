import React, { Component, Suspense } from 'react';
import { Box, Button, CircularProgress, Typography } from '@mui/material';

const centered = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: 8 };

// Catches errors while a page is loading or showing, such as a lost connection.
class PageErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Box role="alert" sx={centered}>
        <Typography>Something went wrong and this page could not be shown.</Typography>
        <Button variant="contained" onClick={() => window.location.reload()}>Reload</Button>
      </Box>
    );
  }
}

// Shows a spinner while a page's code downloads, or a Reload button if the page fails.
export default function PageLoader({ children }) {
  return (
    <PageErrorBoundary>
      <Suspense fallback={<Box sx={centered}><CircularProgress aria-label="Loading page" /></Box>}>
        {children}
      </Suspense>
    </PageErrorBoundary>
  );
}
