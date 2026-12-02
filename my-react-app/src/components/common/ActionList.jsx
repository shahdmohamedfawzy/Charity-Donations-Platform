import React from 'react';
import { Avatar, Box, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';

export const ActionList = ({ children }) => <List sx={{ width: '100%', bgcolor: 'background.paper' }}>{children}</List>;

// A row with an optional picture, some text, and buttons on the right.
// Pass image={null} for a picture-sized avatar that shows the first letter of the title.
export function ActionListItem({ image, title, children, actions }) {
  return (
    <ListItem divider sx={{ flexWrap: 'wrap', gap: 2 }}>
      {image !== undefined && (
        <ListItemAvatar>
          <Avatar alt={title} src={image || undefined} sx={{ width: 100, height: 100, marginRight: '20px' }}>
            {title[0]}
          </Avatar>
        </ListItemAvatar>
      )}
      <ListItemText
        sx={{ flex: '1 1 300px' }}
        primary={title}
        secondary={children}
        primaryTypographyProps={{ sx: { fontSize: '1.3rem' } }}
        secondaryTypographyProps={{ component: 'div' }}
      />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>{actions}</Box>
    </ListItem>
  );
}
