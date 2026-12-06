import React, { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import { useNavigate } from 'react-router-dom';
import { ROLE_PATHS } from '../services/role-matrix.service';
import { getNavItems } from '../app/app.routes';

const profileButtonStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center' };

export default function SideMenu({ role }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const items = getNavItems(role).filter(({ homeOnly }) => !homeOnly);

  const goTo = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <div>
      <button
        className="button-org"
        aria-label="Menu"
        aria-expanded={open}
        style={{ marginLeft: '10px' }}
        onClick={() => setOpen(!open)}
      >
        <MenuIcon />
      </button>
      {open && (
        <div className="Menu">
          <ul>
            <li>
              <button className="menuB" style={profileButtonStyle} onClick={() => goTo(ROLE_PATHS[role].profile)}>
                <PersonRoundedIcon style={{ fontSize: 50 }} />
                <span>View Profile</span>
              </button>
            </li>
            {items.map(({ path, label }) => (
              <li key={path}>
                <button className="menuB" onClick={() => goTo(path)}>{label}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
