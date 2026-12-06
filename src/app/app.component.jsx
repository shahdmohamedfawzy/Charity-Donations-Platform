import React, { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../guards/protected-route.guard';
import { ROLE_PATHS } from '../services/role-matrix.service';
import PageLoader from '../shared/page-loader/page-loader.component';
import { LandingPage } from '../pages/landing-page/landing-page.component';
import { PROTECTED_ROUTES } from './app.routes';

const Login = lazy(() => import('../pages/login/login.component').then((module) => ({ default: module.Login })));
const HomePage = lazy(() => import('../home-page/home-page.component'));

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
