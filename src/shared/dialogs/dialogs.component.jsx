import React from 'react';
import DetailLines from '../detail-lines/detail-lines.component';
import BaseDialog from '../base-dialog/base-dialog.component';

export { default as BaseDialog } from '../base-dialog/base-dialog.component';
export { default as ScheduleDialog } from '../schedule-dialog/schedule-dialog.component';

export const MessageDialog = ({ title, message, onClose }) => (
  <BaseDialog title={title} onClose={onClose} closeLabel="OK" maxWidth="xs">{message}</BaseDialog>
);

export const DetailsDialog = ({ title, details, onClose }) => (
  <BaseDialog title={title} onClose={onClose}><DetailLines details={details} /></BaseDialog>
);

export const ImageDialog = ({ title, image, onClose }) => (
  <BaseDialog title={title} onClose={onClose}>
    <img src={image} alt={title} style={{ width: '100%' }} />
  </BaseDialog>
);

export const SuccessDialog = ({ title, message, onClose }) => (
  <BaseDialog title={title} onClose={onClose} maxWidth="sm" className="dialog" classes={{ paper: 'custom-dialog' }}>
    <div className="image-container">
      <img src={`${process.env.PUBLIC_URL}/images/gif/Done2.gif`} alt="" className="popup-image" />
      <div className="thank-you-text"><strong>{message}</strong></div>
    </div>
  </BaseDialog>
);
