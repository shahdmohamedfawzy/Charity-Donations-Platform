import React from 'react';
import { Navigate } from 'react-router-dom';
import PageLoader from '../shared/page-loader/page-loader.component';
import AppNavbar from '../pages/header/header.component';
import { can, ROLE_PATHS } from '../services/role-matrix.service';
import { getRole } from '../services/authentication.service';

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
