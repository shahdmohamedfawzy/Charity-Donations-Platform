import React, { useState } from 'react';
import { Stack, TextField } from '@mui/material';
import { SolidButton } from '../buttons/buttons.component';
import { MessageDialog } from '../dialogs/dialogs.component';

const EMPTY = { current: '', next: '', confirm: '' };
const FIELDS = [
  { key: 'current', label: 'Current Password', autoComplete: 'current-password' },
  { key: 'next', label: 'New Password', autoComplete: 'new-password' },
  { key: 'confirm', label: 'Confirm New Password', autoComplete: 'new-password' },
];

// Demo only: there is no server yet to check the current password or save the new one.
export default function ChangePasswordForm() {
  const [values, setValues] = useState(EMPTY);
  const [updated, setUpdated] = useState(false);

  const mismatch = values.confirm !== '' && values.next !== values.confirm;
  const complete = Object.values(values).every((value) => value.trim()) && !mismatch;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!complete) return;
    setValues(EMPTY);
    setUpdated(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        {FIELDS.map(({ key, label, autoComplete }) => (
          <TextField
            key={key}
            type="password"
            color="warning"
            label={label}
            autoComplete={autoComplete}
            value={values[key]}
            onChange={(event) => setValues({ ...values, [key]: event.target.value })}
            error={key === 'confirm' && mismatch}
            helperText={key === 'confirm' && mismatch ? 'Passwords do not match' : ''}
          />
        ))}
        <SolidButton type="submit" disabled={!complete}>Change Password</SolidButton>
      </Stack>
      {updated && (
        <MessageDialog
          title="Password Updated"
          message="Your password has been successfully updated."
          onClose={() => setUpdated(false)}
        />
      )}
    </form>
  );
}
