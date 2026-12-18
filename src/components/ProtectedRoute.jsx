import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsSignedIn } from '../store/volunteerSlice';

/**
 * ProtectedRoute
 * Syllabus Concepts Demonstrated:
 * - Protected Routes in React Router v6
 * - Preserving intended destination in router state (`location`)
 * - Supporting both wrapper (`children`) and layout (`<Outlet />`) usage
 */
export default function ProtectedRoute({ children }) {
  // Read the login flag from the Redux store
  const isVolunteerSignedIn = useSelector(selectIsSignedIn);
  const location = useLocation();

  if (!isVolunteerSignedIn) {
    return (
      <Navigate
        to="/volunteer-login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return children ? children : <Outlet />;
}
