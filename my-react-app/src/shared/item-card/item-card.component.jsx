import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';

const cardStyle = {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  maxWidth: 385,
  borderRadius: '1rem',
  transition: 'box-shadow 0.3s',
  '&:hover': { boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)' },
};

const imageStyle = { display: 'block', width: '100%', objectFit: 'cover' };

// Every card in the app: a picture, a title, some content, and buttons at the bottom.
export default function ItemCard({ image, title, imageHeight = 140, children, actions }) {
  return (
    <Card sx={cardStyle} className="item-card">
      {/* A plain img, because `loading` has to come before `src` to work in every browser */}
      <img loading="lazy" decoding="async" src={image} alt={title} style={{ ...imageStyle, height: imageHeight }} />
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">{title}</Typography>
        {children}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, marginTop: 'auto', paddingTop: 2 }}>{actions}</Box>
      </CardContent>
    </Card>
  );
}
