import React, { useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import { useNavigate } from 'react-router-dom';
import { getProfilePath, getUserType } from '../session';

const LINKS = [
  { text: 'View All Donation Requests', path: '/allrequests' },
  { text: 'Choose Donation Category', path: '/category' },
  { text: 'View Registered Organization', path: '/registeredOrg' },
  { text: 'Track Donation Orders', path: '/tracking' },
];

const ROLE_LINKS = {
  teacher: [{ text: 'View Teaching Lessons Requests', path: '/teaching' }],
  doctor: [{ text: 'View Medical Appointments Requests', path: '/appointments' }],
};

export const MenuBar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const links = [...LINKS, ...(ROLE_LINKS[getUserType()] || [])];

  return (
    <div>
      <button className="button-org" aria-label="Menu" style={{ marginLeft: '10px' }} onClick={() => setShowMenu(!showMenu)}><MenuIcon /> </button>
      {showMenu && (
        <div className="Menu">
          <ul>
            <li>
              <button
                className="menuB"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop: '0px' }}
                onClick={() => navigate(getProfilePath())}
              >
                <PersonRoundedIcon style={{ fontSize: 50 }} />
                <span>View Profile</span>
              </button>
            </li>
            {links.map(({ text, path }) => (
              <li key={path}>
                <button onClick={() => navigate(path)} className="menuB">{text}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
