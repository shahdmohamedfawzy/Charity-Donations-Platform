import React, { useState } from 'react';
import { IconButton, Stack, TextField } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import { BRAND_COLOR } from '../buttons/buttons.component';

// Profile fields that are edited one at a time.
export default function EditableFields({ fields, values, onSave }) {
  const [editing, setEditing] = useState({ key: null, value: '' });

  return (
    <Stack spacing={2} sx={{ margin: '20px 0' }}>
      {fields.map(({ key, label, type = 'text', optional = false }) => {
        const isEditing = editing.key === key;
        const invalid = isEditing && !optional && !editing.value.trim();
        const save = () => {
          onSave(key, editing.value.trim());
          setEditing({ key: null, value: '' });
        };
        return (
          <Stack key={key} direction="row" spacing={1} alignItems="center">
            <TextField
              fullWidth
              color="warning"
              label={label}
              type={isEditing ? type : 'text'}
              value={isEditing ? editing.value : values[key]}
              onChange={(event) => setEditing({ key, value: event.target.value })}
              InputProps={{ readOnly: !isEditing }}
              InputLabelProps={{ shrink: true }}
              error={invalid}
              helperText={invalid ? `${label} cannot be empty` : ''}
            />
            {isEditing ? (
              <IconButton aria-label={`Save ${label}`} disabled={invalid} onClick={save} sx={{ color: BRAND_COLOR }}>
                <CheckIcon />
              </IconButton>
            ) : (
              <IconButton aria-label={`Edit ${label}`} onClick={() => setEditing({ key, value: values[key] })} sx={{ color: BRAND_COLOR }}>
                <EditIcon />
              </IconButton>
            )}
          </Stack>
        );
      })}
    </Stack>
  );
}
