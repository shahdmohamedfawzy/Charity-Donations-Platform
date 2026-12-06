import React from 'react';
import { Avatar, IconButton, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';
import { donationOfferDonors, driverUpdates, messages } from '../../data/notifications';

const listStyle = { width: '100%', maxWidth: 360, bgcolor: 'background.paper' };

export const MessageList = () => (
  <List sx={listStyle}>
    {messages.map(({ from, subject, text }) => (
      <ListItem key={from} alignItems="flex-start">
        <ListItemAvatar><Avatar>{from[0]}</Avatar></ListItemAvatar>
        <ListItemText primary={subject} secondary={`${from} — ${text}`} />
      </ListItem>
    ))}
  </List>
);

export const DriverUpdateList = () => (
  <List sx={listStyle}>
    {driverUpdates.map(({ driver, time }) => (
      <ListItem key={driver} disableGutters>
        <ListItemText primary={`Driver ${driver} arrived at ${time}`} />
      </ListItem>
    ))}
  </List>
);

export const DonationOfferList = ({ onNavigate }) => (
  <List sx={listStyle}>
    {donationOfferDonors.map((donor) => (
      <ListItem
        key={donor}
        secondaryAction={
          <IconButton component={Link} to="/TrackOrg" onClick={onNavigate} aria-label={`View ${donor}'s offer`} sx={{ color: 'orangered' }}>
            <ArrowForwardIcon />
          </IconButton>
        }
      >
        <ListItemText primary={`A donor, ${donor}, wants to fulfill your request`} />
      </ListItem>
    ))}
  </List>
);
