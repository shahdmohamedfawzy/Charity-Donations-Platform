import React from 'react';
import { CssBaseline } from '@mui/material';
import Header from './landing-header/landing-header.component';
import PlaceToVist from './place-to-visit/place-to-visit.component';

const rootStyle = {
  minHeight: '100vh',
  lineHeight: 1.43,
  backgroundImage: `url(${process.env.PUBLIC_URL}/images/landingpage3.webp)`,
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'cover',
};

export const LandingPage = () => (
  <div className="App">
    <div style={rootStyle}>
      <CssBaseline />
      <Header />
      <PlaceToVist />
    </div>
  </div>
);
