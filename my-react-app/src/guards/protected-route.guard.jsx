import React from 'react';
import { Navigate } from 'react-router-dom';
import PageLoader from '../components/common/PageLoader';
import AppNavbar from '../components/layout/AppNavbar';
import { can, ROLE_PATHS } from './roles';
import { getRole } from './session';

// Shows the page, with the navbar, if the signed-in role has `permission`
// (or is exactly `onlyRole`). Otherwise sends people to the login or their own home page.
export default function ProtectedRoute({ permission, onlyRole, children }) {
  const role = getRole();
  if (!role) return <Navigate to="/Login" replace />;

  const allowed = onlyRole ? role === onlyRole : can(role, permission);
  if (!allowed) return <Navigate to={ROLE_PATHS[role].home} replace />;

  return (
    <>
      <AppNavbar role={role} />
      <PageLoader>{children}</PageLoader>
    </>
  );
}
