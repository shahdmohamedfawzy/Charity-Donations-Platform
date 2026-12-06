import React, { useState } from 'react';
import { MenuItem, Stack, TextField, Typography } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers';
import { SolidButton } from '../buttons/buttons.component';
import BaseDialog from '../base-dialog/base-dialog.component';

const TRANSPORT_OPTIONS = ['Truck', 'Car', 'Motorcycle'];
const clockViews = { hours: renderTimeViewClock, minutes: renderTimeViewClock, seconds: renderTimeViewClock };
const stepStyle = { minWidth: '32px', padding: '6px' };

// Picks a date and time, plus (optionally) transport and a quantity from 1 to `maxQuantity`.
// Calls onSubmit({ date, transport, quantity }) once everything needed is filled in.
export default function ScheduleDialog({
  title,
  dateLabel = 'Select pickup date and time',
  submitLabel = 'Submit',
  askTransport = true,
  maxQuantity,
  unit = '',
  onSubmit,
  onClose,
}) {
  const [date, setDate] = useState(null);
  const [transport, setTransport] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const asksQuantity = maxQuantity !== undefined;
  const dateMissing = !date || !date.isValid();
  const transportMissing = askTransport && !transport;

  const handleSubmit = () => {
    setSubmitted(true);
    if (dateMissing || transportMissing) return;
    onSubmit({ date, transport, quantity });
  };

  return (
    <BaseDialog title={title} onClose={onClose} actions={<SolidButton onClick={handleSubmit}>{submitLabel}</SolidButton>}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Stack spacing={2} sx={{ paddingTop: 1 }}>
          <DateTimePicker
            label={dateLabel}
            value={date}
            onChange={setDate}
            viewRenderers={clockViews}
            slotProps={{
              textField: {
                color: 'warning',
                error: submitted && dateMissing,
                helperText: submitted && dateMissing ? 'You must choose a date and time' : '',
              },
            }}
          />
          {askTransport && (
            <TextField
              select
              color="warning"
              label="Choose transportation type"
              value={transport}
              onChange={(event) => setTransport(event.target.value)}
              error={submitted && transportMissing}
              helperText={submitted && transportMissing ? 'You must choose one from the list' : ''}
            >
              {TRANSPORT_OPTIONS.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
            </TextField>
          )}
          {asksQuantity && (
            <div>
              <Typography gutterBottom>Please add the quantity you would like to donate:</Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <SolidButton sx={stepStyle} aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>-</SolidButton>
                <span data-testid="quantity">{quantity}</span>
                <SolidButton sx={stepStyle} aria-label="Increase quantity" disabled={quantity >= maxQuantity} onClick={() => setQuantity(quantity + 1)}>+</SolidButton>
                <span>{unit} (up to {maxQuantity})</span>
              </Stack>
            </div>
          )}
        </Stack>
      </LocalizationProvider>
    </BaseDialog>
  );
}
