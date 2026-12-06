import React from 'react';
import { Box, Typography } from '@mui/material';

// The rounded, centred box used by forms and profiles.
export default function FormPanel({ title, width = 600, children }) {
  return (
    <Box
      sx={{
        maxWidth: width,
        margin: '30px auto',
        padding: '30px',
        borderRadius: '30px',
        boxShadow: '0 0 10px 5px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Typography variant="h5" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>{title}</Typography>
      {children}
    </Box>
  );
}
