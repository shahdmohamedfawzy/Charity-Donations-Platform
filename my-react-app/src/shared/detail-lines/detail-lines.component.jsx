import React from 'react';
import { Typography } from '@mui/material';

// Shows [label, value] pairs, skipping empty values.
export default function DetailLines({ details, variant = 'body1' }) {
  return details
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([label, value]) => (
      <Typography key={label} variant={variant}>
        <strong>{label}:</strong> {value}
      </Typography>
    ));
}
