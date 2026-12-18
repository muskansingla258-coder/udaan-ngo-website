import { describe, it, expect, beforeEach } from 'vitest';
import { createAppStore, loadVolunteerState } from '../store/store';
import {
  initialVolunteerState,
  signInVolunteer,
  signOutVolunteer,
  selectIsSignedIn,
  selectVolunteerAccount
} from '../store/volunteerSlice';

describe('volunteerSlice (Redux Toolkit) - unit tests', () => {
  let store;

  beforeEach(() => {
    localStorage.clear();
    // A fresh store for every test, starting signed out
    store = createAppStore({ ...initialVolunteerState });
  });

  it('starts signed out', () => {
    expect(selectIsSignedIn(store.getState())).toBe(false);
    expect(selectVolunteerAccount(store.getState())).toBeNull();
  });

  it('signs a volunteer in and out (used by ProtectedRoute)', () => {
    store.dispatch(signInVolunteer({ name: ' Jasmeen ', email: 'jasmeen@udaan.org', role: 'Youth Lead' }));
    expect(selectIsSignedIn(store.getState())).toBe(true);
    expect(selectVolunteerAccount(store.getState()).name).toBe('Jasmeen');
    expect(selectVolunteerAccount(store.getState()).signedInAt).toBeTruthy();

    store.dispatch(signOutVolunteer());
    expect(selectIsSignedIn(store.getState())).toBe(false);
    expect(selectVolunteerAccount(store.getState())).toBeNull();
  });

  it('uses default values when name, email or role are empty', () => {
    store.dispatch(signInVolunteer({ name: '', email: '' }));
    const account = selectVolunteerAccount(store.getState());
    expect(account.name).toBe('Udaan Volunteer');
    expect(account.role).toBe('Community Mentor');
  });

  it('saves the session to localStorage and restores it in a new store', () => {
    store.dispatch(signInVolunteer({ name: 'Devraj', email: 'devraj@udaan.org', role: 'Mentor' }));

    const restored = loadVolunteerState();
    expect(restored.isVolunteerSignedIn).toBe(true);

    const newStore = createAppStore(restored);
    expect(selectVolunteerAccount(newStore.getState()).name).toBe('Devraj');
  });

  it('ignores old pledge data saved by a previous version of the app', () => {
    localStorage.setItem(
      'udaan_volunteer_store',
      JSON.stringify({ state: { pledgedActivities: [{ id: 'x' }], isVolunteerSignedIn: false }, version: 0 })
    );
    const restored = loadVolunteerState();
    expect(restored).toEqual({ isVolunteerSignedIn: false, volunteerAccount: null });
  });
});
