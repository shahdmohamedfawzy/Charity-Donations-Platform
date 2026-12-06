import React from 'react';
import { MenuItem, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { BRAND_COLOR, PillButton, SolidButton } from '../buttons/buttons.component';
import { getOptions } from './use-item-filters';

const border = '1px solid rgba(0, 0, 0, 0.12)';
const selected = { background: BRAND_COLOR, color: '#fff' };

const toggleGroupStyle = {
  width: '100%',
  marginBottom: '8px',
  '& .MuiToggleButton-root': {
    margin: '-1px 0 8px',
    border,
    borderTop: border,
    color: '#000',
    fontFamily: "'Raleway', sans-serif",
    fontSize: '.8rem',
    '&:hover': selected,
  },
  '& .MuiToggleButton-root.Mui-selected': { ...selected, '&:hover': selected },
};

const ToggleFilter = ({ label, options, value, onChange }) => (
  <div>
    <Typography variant="h6" gutterBottom>By {label}:</Typography>
    <ToggleButtonGroup
      exclusive
      orientation="vertical"
      value={value || null}
      onChange={(event, newValue) => onChange(newValue)}
      sx={toggleGroupStyle}
    >
      {options.map((option) => <ToggleButton key={option} value={option}>{option}</ToggleButton>)}
    </ToggleButtonGroup>
    <PillButton size="small" onClick={() => onChange(null)}>Reset</PillButton>
  </div>
);

const SelectFilter = ({ label, options, value, onChange }) => (
  <TextField select fullWidth label={label} value={value || ''} onChange={(event) => onChange(event.target.value)}>
    <MenuItem value="">All</MenuItem>
    {options.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
  </TextField>
);

// `fields` is a list of { key, label }. The options come from the items themselves.
export default function FilterPanel({ items, fields, control = 'toggle', filters, setFilter, clearFilters }) {
  const Filter = control === 'select' ? SelectFilter : ToggleFilter;
  return (
    <Stack spacing={3}>
      <Typography variant="h5" sx={{ color: BRAND_COLOR, fontWeight: 'bold' }}>Filter</Typography>
      {fields.map(({ key, label }) => (
        <Filter
          key={key}
          label={label}
          options={getOptions(items, key)}
          value={filters[key]}
          onChange={(value) => setFilter(key, value)}
        />
      ))}
      {control === 'select' && <SolidButton onClick={clearFilters}>Clear Filters</SolidButton>}
    </Stack>
  );
}
