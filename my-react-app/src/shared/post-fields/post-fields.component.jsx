import React from 'react';
import { MenuItem, Stack, TextField } from '@mui/material';
import { isBlank, isInvalid } from '../../models/post-types.model';

// The inputs for one kind of post. Keeps a post's current value as an option even if it is
// not in the usual list, so editing never loses it.
export default function PostFields({ fields, values, onChange, showErrors = false }) {
  return (
    <Stack spacing={2} sx={{ paddingTop: 1 }}>
      {fields.map(({ key, label, type = 'text', options }) => {
        const value = values[key] ?? '';
        const choices = options && !isBlank(value) && !options.includes(value) ? [value, ...options] : options;
        return (
          <TextField
            key={key}
            fullWidth
            color="warning"
            label={label}
            type={type}
            value={value}
            select={Boolean(options)}
            onChange={(event) => onChange(key, event.target.value)}
            error={showErrors && isInvalid({ type }, value)}
            inputProps={type === 'number' ? { min: 1 } : undefined}
          >
            {choices && choices.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
          </TextField>
        );
      })}
    </Stack>
  );
}
