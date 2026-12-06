import React from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import blood from '../../assets/images/blooddonation.png';
import clothes from '../../assets/images/clothdonation (2).webp';
import food from '../../assets/images/fooddonation.webp';
import medical from '../../assets/images/medicaldonation.webp';
import school from '../../assets/images/schoolsuppliesdonation.webp';
import toys from '../../assets/images/toysdonation.webp';
import { BRAND_COLOR } from '../../shared/buttons/buttons.component';

const CATEGORIES = [
  { label: 'Medical donations', path: '/medical', image: medical },
  { label: 'Blood donations', path: '/blood', image: blood },
  { label: 'Food donations', path: '/food', image: food },
  { label: 'Clothes donations', path: '/cloth', image: clothes },
  { label: 'School supplies donations', path: '/schoolsupplies', image: school },
  { label: 'Toys donations', path: '/toy', image: toys },
];

const tileStyle = {
  padding: 2,
  backgroundColor: '#F6F5F2',
  transition: 'background-color 0.3s ease',
  '&:hover, &:focus-visible': { backgroundColor: '#333', boxShadow: '0px 0px 10px 0px rgba(0,0,0,0.75)' },
};

const tileContentStyle = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  width: 150,
  height: 150,
  border: '2px solid #000',
  borderRadius: '4px',
  backgroundColor: '#fff',
  color: BRAND_COLOR,
  fontWeight: 'bold',
  fontSize: '0.875rem',
};

export default function SelectCategory() {
  const navigate = useNavigate();
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', padding: 4 }}>
      <Box sx={{ border: '1px solid #000', borderRadius: '4px', padding: '4px', backgroundColor: '#F6F5F2' }}>
        <Typography component="h1" align="center" sx={{ fontSize: { xs: '1.8em', sm: '3em' }, fontWeight: 'bold', color: BRAND_COLOR }}>
          Select one of the Categories
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
          {CATEGORIES.map(({ label, path, image }) => (
            <ButtonBase key={path} sx={tileStyle} onClick={() => navigate(path)}>
              <Box sx={tileContentStyle}>
                <img src={image} alt="" style={{ width: '80%', marginBottom: '8px' }} />
                {label}
              </Box>
            </ButtonBase>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
