import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AppProvider } from '../context/AppContext';
import { Provider } from 'react-redux';
import { createAppStore } from '../store/store';
import { initialVolunteerState } from '../store/volunteerSlice';
import ProtectedRoute from '../components/ProtectedRoute';
import VolunteerLogin from '../pages/VolunteerLogin';
import {
  VolunteerPortalLayout,
  VolunteerDashboardTab,
  VolunteerPassportTab
} from '../pages/VolunteerPortal';
import StoryDetail from '../pages/StoryDetail';
import ActivityCalendar from '../pages/ActivityCalendar';

// Opt in to React Router v7 behaviour (same as main.jsx) to avoid console warnings
const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

describe('Integration Tests: Routing, Protected Routes & Calendar CRUD', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('redirects unauthenticated user from protected route to /volunteer-login and unlocks portal after sign-in', () => {
    const showToast = vi.fn();
    // Fresh Redux store with a signed-out volunteer
    const store = createAppStore({ ...initialVolunteerState });
    render(
      <Provider store={store}>
        <AppProvider>
          <MemoryRouter initialEntries={['/volunteer-portal/passport']} future={routerFuture}>
            <Routes>
              <Route path="/volunteer-login" element={<VolunteerLogin showToast={showToast} />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/volunteer-portal" element={<VolunteerPortalLayout showToast={showToast} />}>
                  <Route index element={<VolunteerDashboardTab />} />
                  <Route path="passport" element={<VolunteerPassportTab showToast={showToast} />} />
                </Route>
              </Route>
            </Routes>
          </MemoryRouter>
        </AppProvider>
      </Provider>
    );

    // Protected route redirects to login page
    expect(screen.getByText(/Volunteer Portal Access/i)).toBeInTheDocument();
    expect(screen.getByText(/\/volunteer-portal\/passport/i)).toBeInTheDocument();

    // Sign in via one-click demo pass
    fireEvent.click(screen.getByRole('button', { name: /One-Click Demo Volunteer Pass/i }));

    // Now inside nested protected route
    expect(screen.getByText(/Welcome, Jasmeen Kaur/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /My Volunteer Passport/i })).toBeInTheDocument();
  });

  it('renders dynamic story details via useParams on /our-stories/:storyId', () => {
    render(
      <MemoryRouter initialEntries={['/our-stories/aisha-tech']} future={routerFuture}>
        <Routes>
          <Route path="/our-stories/:storyId" element={<StoryDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Aisha's Journey to Tech/i })).toBeInTheDocument();
    expect(screen.getByText(/Rajasthan, India/i)).toBeInTheDocument();
  });

  it('performs full Create, Read, Update, and Delete workflow on ActivityCalendar', () => {
    const showToast = vi.fn();
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(
      <AppProvider>
        <MemoryRouter future={routerFuture}>
          <ActivityCalendar showToast={showToast} />
        </MemoryRouter>
      </AppProvider>
    );

    // CREATE: Open modal and publish a custom activity
    fireEvent.click(screen.getByRole('button', { name: /Host \/ Add Activity/i }));
    fireEvent.change(screen.getByLabelText(/Activity Title/i), {
      target: { value: 'Sunday Phonics Workshop' }
    });
    fireEvent.change(screen.getByLabelText(/Venue \/ Hub/i), {
      target: { value: 'Sector 21 Park, Gurugram' }
    });
    fireEvent.change(screen.getByLabelText(/Activity Description/i), {
      target: { value: 'Teaching phonics and storytelling to elementary learners.' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Publish Activity/i }));

    // READ: Verify created item appears
    expect(screen.getByText('Sunday Phonics Workshop')).toBeInTheDocument();

    // UPDATE: Edit the created custom activity
    fireEvent.click(screen.getByRole('button', { name: /Edit activity Sunday Phonics Workshop/i }));
    fireEvent.change(screen.getByLabelText(/Activity Title/i), {
      target: { value: 'Sunday Advanced Phonics Circle' }
    });
    fireEvent.click(screen.getByRole('button', { name: /Save Changes/i }));
    expect(screen.getByText('Sunday Advanced Phonics Circle')).toBeInTheDocument();

    // DELETE: Remove the custom activity
    fireEvent.click(screen.getByRole('button', { name: /Delete activity Sunday Advanced Phonics Circle/i }));
    expect(screen.queryByText('Sunday Advanced Phonics Circle')).not.toBeInTheDocument();
  });
});
