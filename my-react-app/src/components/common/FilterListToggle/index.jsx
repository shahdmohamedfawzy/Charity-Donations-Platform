import React from 'react';
import { Button, ToggleButton, ToggleButtonGroup } from '@mui/material';

const orange = { background: '#fd580b', color: '#fff' };
const border = '1px solid rgba(0, 0, 0, 0.12)';

const toggleStyle = {
  fontFamily: "'Raleway', sans-serif",
  fontSize: '.8rem',
  border,
  color: '#000',
  '&:hover': orange,
  '&.Mui-selected, &.Mui-selected:hover': { ...orange, borderRadius: '10px' },
};

const groupStyle = {
  width: '100%',
  marginBottom: '8px',
  '& .MuiToggleButton-root': { margin: '-1px 0 8px', borderTop: border },
  '& .MuiToggleButton-root:first-of-type': { marginTop: '8px', borderRadius: '10px 10px 0 0' },
  '& .MuiToggleButton-root:last-of-type': { borderRadius: '0 0 10px 10px' },
};

const resetStyle = {
  textTransform: 'none',
  backgroundColor: 'white',
  color: 'black',
  borderRadius: '10px',
  border,
  '&:hover': { backgroundColor: '#fd580b', color: '#fff' },
};

// Calls selectToggle(event, value); value is null when the filter is cleared.
const FilterListToggle = ({ options, value = null, selectToggle }) => (
  <div>
    <ToggleButtonGroup
      value={value}
      onChange={selectToggle}
      exclusive
      orientation="vertical"
      sx={groupStyle}
    >
      {options.map(({ label, id, value: optionValue }) => (
        <ToggleButton sx={toggleStyle} key={id} value={optionValue}>
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
    <Button sx={resetStyle} onClick={(event) => selectToggle(event, null)}>
      Reset
    </Button>
  </div>
);

export default FilterListToggle;
