import React, { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './auth/ProtectedRoute';
import { ROLE_PATHS } from './auth/roles';
import PageLoader from './components/common/PageLoader';
import { LandingPage } from './LandingPage';
import { PROTECTED_ROUTES } from './routes';

const Login = lazy(() => import('./Homepage/Login').then((module) => ({ default: module.Login })));
const HomePage = lazy(() => import('./Pages/HomePage'));

// Each ProtectedRoute has a key so page state never carries over between pages.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/Login" element={<PageLoader><Login /></PageLoader>} />

      {Object.entries(ROLE_PATHS).map(([role, { home }]) => (
        <Route
          key={home}
          path={home}
          element={
            <ProtectedRoute key={home} onlyRole={role}>
              <HomePage role={role} />
            </ProtectedRoute>
          }
        />
      ))}

      {PROTECTED_ROUTES.map(({ path, permission, element }) => (
        <Route
          key={path}
          path={path}
          element={
            <ProtectedRoute key={path} permission={permission}>
              {element}
            </ProtectedRoute>
          }
        />
      ))}
    </Routes>
  );
}
