import React from 'react';
import { Box, LinearProgress, Typography } from '@mui/material';
import { BRAND_COLOR } from '../buttons/buttons.component';

const barStyle = {
  height: 8,
  borderRadius: 4,
  backgroundColor: '#e0e0e0',
  '& .MuiLinearProgress-bar': { backgroundColor: BRAND_COLOR },
};

export default function DonationProgress({ donated, quantity, unit = '' }) {
  const label = `${donated} of ${quantity} ${unit}`.trim();
  return (
    <Box sx={{ marginTop: 2 }}>
      <LinearProgress
        variant="determinate"
        aria-label={`${label} donated`}
        value={Math.min(100, (donated / quantity) * 100)}
        sx={barStyle}
      />
      <Typography variant="body2" sx={{ marginTop: 0.5 }}>{label} already donated</Typography>
    </Box>
  );
}
