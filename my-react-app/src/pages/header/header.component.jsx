import React, { useState } from 'react';
import { AppBar, Badge, Box, IconButton, Menu, MenuItem, Popover, Toolbar, Typography } from '@mui/material';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MailIcon from '@mui/icons-material/Mail';
import MoreIcon from '@mui/icons-material/MoreVert';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useNavigate } from 'react-router-dom';
import { can, PERMISSIONS, ROLE_PATHS } from '../../services/role-matrix.service';
import { logOut } from '../../services/authentication.service';
import { donationOfferDonors, driverUpdates, messages } from '../../data/notifications';
import { BRAND_COLOR } from '../../shared/buttons/buttons.component';
import { DonationOfferList, DriverUpdateList, MessageList } from './notification-lists.component';
import SideMenu from '../../side-nav/side-nav.component';

const PANELS = [
  { id: 'messages', label: 'Messages', permission: PERMISSIONS.READ_MESSAGES, Icon: MailIcon, count: messages.length, List: MessageList },
  { id: 'driver-updates', label: 'Notifications', permission: PERMISSIONS.RECEIVE_DRIVER_UPDATES, Icon: NotificationsIcon, count: driverUpdates.length, List: DriverUpdateList },
  { id: 'donation-offers', label: 'Notifications', permission: PERMISSIONS.REVIEW_DONATION_OFFERS, Icon: NotificationsIcon, count: donationOfferDonors.length, List: DonationOfferList },
];

const ACCOUNT_MENU_ID = 'primary-search-account-menu';
const topRight = { vertical: 'top', horizontal: 'right' };

export default function AppNavbar({ role }) {
  const navigate = useNavigate();
  // What is open ('more', 'account' or a panel id) and the element it is attached to
  const [open, setOpen] = useState({ id: null, anchor: null });
  const close = () => setOpen({ id: null, anchor: null });
  const openAt = (id) => (event) => setOpen({ id, anchor: event.currentTarget });
  // Items in the "more" menu unmount as it closes, so attach to its button instead
  const openFromMore = (id) => () => setOpen({ id, anchor: open.anchor });

  const paths = ROLE_PATHS[role];
  const panels = PANELS.filter(({ permission }) => can(role, permission));
  const activePanel = panels.find(({ id }) => id === open.id);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ backgroundColor: '#333' }}>
        <Toolbar>
          <SideMenu role={role} />
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ display: { xs: 'none', sm: 'block' }, color: BRAND_COLOR, marginLeft: '30px' }}
          >
            Charity Catalyst
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <button className="button-org" style={{ marginLeft: '10px', width: '60px' }} onClick={() => navigate(paths.home)}>
            Home
          </button>

          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
            {panels.map(({ id, label, Icon, count }) => (
              <IconButton key={id} size="large" aria-label={`${label} (${count})`} color="inherit" onClick={openAt(id)}>
                <Badge badgeContent={count} color="error"><Icon /></Badge>
              </IconButton>
            ))}
            <IconButton
              size="large"
              edge="end"
              aria-label="Account"
              aria-controls={ACCOUNT_MENU_ID}
              aria-haspopup="true"
              color="inherit"
              onClick={openAt('account')}
            >
              <AccountCircle />
            </IconButton>
          </Box>
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton size="large" aria-label="Show more" aria-haspopup="true" color="inherit" onClick={openAt('more')}>
              <MoreIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Menu anchorEl={open.anchor} anchorOrigin={topRight} transformOrigin={topRight} open={open.id === 'more'} onClose={close}>
        {panels.map(({ id, label, Icon, count }) => (
          <MenuItem key={id} onClick={openFromMore(id)}>
            <Badge badgeContent={count} color="error" sx={{ marginRight: 2 }}><Icon /></Badge>
            {label}
          </MenuItem>
        ))}
        <MenuItem onClick={openFromMore('account')}>
          <AccountCircle sx={{ marginRight: 2 }} />
          Profile
        </MenuItem>
      </Menu>

      <Menu
        id={ACCOUNT_MENU_ID}
        anchorEl={open.anchor}
        anchorOrigin={topRight}
        transformOrigin={topRight}
        open={open.id === 'account'}
        onClose={close}
      >
        <MenuItem onClick={() => { close(); navigate(paths.profile); }}>My account</MenuItem>
        <MenuItem onClick={() => { logOut(); navigate('/'); }}>Log out</MenuItem>
      </Menu>

      <Popover
        open={Boolean(activePanel)}
        anchorEl={open.anchor}
        onClose={close}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Box sx={{ padding: 2 }}>{activePanel && <activePanel.List onNavigate={close} />}</Box>
      </Popover>
    </Box>
  );
}
