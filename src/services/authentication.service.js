import { isRole, ROLES } from './role-matrix.service';

// NOTE: this is a demo. The role lives in the browser, where anyone can edit it, so
// these checks shape the UI but do not protect data. Real protection needs a server.
const STORAGE_KEY = 'userType';

const DEMO_PASSWORD = '1';
const DEMO_ACCOUNTS = {
  'donor@gmail.com': ROLES.DONOR,
  'teacher@gmail.com': ROLES.TEACHER,
  'doctor@gmail.com': ROLES.DOCTOR,
  'org@gmail.com': ROLES.ORGANIZATION,
  'admin@gmail.com': ROLES.ADMIN,
};

// The signed-in role, or null if nobody is signed in or the stored value is not a role.
export const getRole = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return isRole(stored) ? stored : null;
};

// Returns the role on success, or null if the details are wrong.
export const logIn = (email, password) => {
  const role = DEMO_ACCOUNTS[email.trim()];
  if (!isRole(role) || password.trim() !== DEMO_PASSWORD) return null;
  localStorage.setItem(STORAGE_KEY, role);
  return role;
};

export const logOut = () => localStorage.removeItem(STORAGE_KEY);
