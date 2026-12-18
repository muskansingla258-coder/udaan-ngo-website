import { describe, it, expect, beforeEach } from 'vitest';
import { createAppStore, loadVolunteerState } from '../store/store';
import {
  initialVolunteerState,
  addPledge,
  removePledge,
  togglePledge,
  clearAllPledges,
  setVolunteerProfile,
  signInVolunteer,
  signOutVolunteer,
  openPledgeModal,
  closePledgeModal,
  selectTotalHours,
  selectPledgedActivities
} from '../store/volunteerSlice';

describe('volunteerSlice (Redux Toolkit) - unit tests', () => {
  let store;

  beforeEach(() => {
    localStorage.clear();
    // A fresh store for every test, starting from the default state
    store = createAppStore({ ...initialVolunteerState });
  });

  it('computes total pledged hours with a selector', () => {
    expect(selectTotalHours(store.getState())).toBe(8);
  });

  it('adds pledges and prevents duplicates', () => {
    store.dispatch(addPledge({ id: 'v-act-2', title: 'Mobile Health Camp', hoursPerMonth: 6 }));
    expect(selectPledgedActivities(store.getState())).toHaveLength(2);
    expect(selectTotalHours(store.getState())).toBe(14);

    // Same id again -> ignored
    store.dispatch(addPledge({ id: 'v-act-2', title: 'Mobile Health Camp' }));
    expect(selectPledgedActivities(store.getState())).toHaveLength(2);
  });

  it('toggles, removes and clears pledges', () => {
    store.dispatch(togglePledge({ id: 'v-act-3', title: 'Art Therapy', hoursPerMonth: 4 }));
    expect(selectPledgedActivities(store.getState()).some((p) => p.id === 'v-act-3')).toBe(true);

    store.dispatch(togglePledge({ id: 'v-act-3' }));
    expect(selectPledgedActivities(store.getState()).some((p) => p.id === 'v-act-3')).toBe(false);

    store.dispatch(removePledge('v-act-1'));
    expect(selectPledgedActivities(store.getState())).toHaveLength(0);

    store.dispatch(addPledge({ id: 'x', title: 'X' }));
    store.dispatch(clearAllPledges());
    expect(selectPledgedActivities(store.getState())).toHaveLength(0);
  });

  it('manages volunteer login state for protected routes', () => {
    store.dispatch(signInVolunteer({ name: ' Jasmeen ', email: 'jasmeen@udaan.org', role: 'Youth Lead' }));
    const signedIn = store.getState().volunteer;
    expect(signedIn.isVolunteerSignedIn).toBe(true);
    expect(signedIn.volunteerAccount.name).toBe('Jasmeen');
    expect(signedIn.volunteerAccount.signedInAt).toBeTruthy();

    store.dispatch(signOutVolunteer());
    expect(store.getState().volunteer.isVolunteerSignedIn).toBe(false);
    expect(store.getState().volunteer.volunteerAccount).toBeNull();
  });

  it('opens/closes the pledge modal and updates the profile', () => {
    store.dispatch(openPledgeModal());
    expect(store.getState().volunteer.isPledgeModalOpen).toBe(true);
    store.dispatch(closePledgeModal());
    expect(store.getState().volunteer.isPledgeModalOpen).toBe(false);

    store.dispatch(setVolunteerProfile({ preferredCity: 'Mumbai' }));
    expect(store.getState().volunteer.preferredCity).toBe('Mumbai');
  });

  it('saves to localStorage and restores the data in a new store', () => {
    store.dispatch(addPledge({ id: 'v-act-9', title: 'Story Time', hoursPerMonth: 2 }));
    store.dispatch(openPledgeModal());

    const restored = loadVolunteerState();
    expect(restored.pledgedActivities).toHaveLength(2);
    // The modal flag is never restored as "open"
    expect(restored.isPledgeModalOpen).toBe(false);

    const newStore = createAppStore(restored);
    expect(selectTotalHours(newStore.getState())).toBe(10);
  });

  it('reads data saved by the previous version of the app (wrapped in "state")', () => {
    localStorage.setItem(
      'udaan_volunteer_store',
      JSON.stringify({ state: { preferredCity: 'Jaipur', pledgedActivities: [] }, version: 0 })
    );
    const restored = loadVolunteerState();
    expect(restored.preferredCity).toBe('Jaipur');
    expect(restored.pledgedActivities).toEqual([]);
  });
});
