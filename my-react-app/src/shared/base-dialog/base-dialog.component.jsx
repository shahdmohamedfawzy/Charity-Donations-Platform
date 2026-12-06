import React from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { SolidButton } from '../common/Buttons';

// Dialogs are open while they are rendered. `actions` go before the close button.
export default function BaseDialog({ title, onClose, actions, closeLabel = 'Close', maxWidth = 'md', children, ...props }) {
  return (
    <Dialog open onClose={onClose} fullWidth maxWidth={maxWidth} {...props}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
      <DialogActions>
        {actions}
        <SolidButton onClick={onClose}>{closeLabel}</SolidButton>
      </DialogActions>
    </Dialog>
  );
}
