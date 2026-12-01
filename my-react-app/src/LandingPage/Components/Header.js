import React, { useEffect, useState } from 'react';
import { AppBar, Collapse, IconButton, Toolbar } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Link as Scroll } from 'react-scroll';

const rootStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
};
const accent = { color: '#fd580b' };

export default function Header() {
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    setChecked(true);
  }, []);

  return (
    <div style={rootStyle} id="header">
      <AppBar elevation={0} sx={{ background: 'none' }}>
        <Toolbar sx={{ width: '80%' }}>
          <div style={{ display: 'flex' }}>
            <div style={{ width: '100px', height: '50px' }}>
              <img
                src={`${process.env.PUBLIC_URL}/images/Logo2.png`}
                alt="CharityCatalyst logo"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '5px' }}
              />
            </div>
            <h1 style={{ margin: 0, fontSize: '28px' }}>
              Charity<span style={accent}>Catalyst.</span>
            </h1>
          </div>
        </Toolbar>
      </AppBar>

      <Collapse in={checked} {...(checked ? { timeout: 1000 } : {})} collapsedSize={50}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ color: '#fff', fontSize: '4.5rem' }}>
            Welcome to <br />
            Charity<span style={accent}>Catalyst.</span>
          </h1>
          <Scroll to="place-to-visit" smooth={true}>
            <IconButton size="large" aria-label="Scroll to About Us">
              <ExpandMoreIcon sx={{ ...accent, fontSize: '4rem' }} />
            </IconButton>
          </Scroll>
        </div>
      </Collapse>
    </div>
  );
}
