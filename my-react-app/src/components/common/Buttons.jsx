import React from 'react';
import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';

export const BRAND_COLOR = '#fd580b';
const BRAND_HOVER = '#ff6e40';

// Outlined button for actions on cards and lists
export const PillButton = styled((props) => <Button variant="outlined" {...props} />)({
  borderRadius: '1rem',
  color: 'black',
  border: '1px solid black',
  '&:hover': { backgroundColor: BRAND_COLOR, color: 'white', border: `1px solid ${BRAND_COLOR}` },
});

// Filled button for dialogs, forms and main actions
export const SolidButton = styled((props) => <Button variant="contained" {...props} />)({
  borderRadius: '2px',
  backgroundColor: BRAND_COLOR,
  color: 'white',
  '&:hover': { backgroundColor: BRAND_HOVER },
});
