import React from 'react';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { styled } from '@mui/material/styles';
import { SolidButton } from '../buttons/buttons.component';

const HiddenInput = styled('input')({
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

export default function UploadButton({ label = 'Upload file', icon = <CloudUploadIcon /> }) {
  return (
    <SolidButton component="label" startIcon={icon}>
      {label}
      <HiddenInput type="file" />
    </SolidButton>
  );
}
