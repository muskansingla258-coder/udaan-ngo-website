import { configureStore } from '@reduxjs/toolkit';
import volunteerReducer, { initialVolunteerState } from './volunteerSlice';

/**
 * Redux store
 * - configureStore combines our slice reducers and enables Redux DevTools.
 * - The volunteer login session is saved to localStorage, so the volunteer
 *   stays signed in after a page refresh.
 */

const STORAGE_KEY = 'udaan_volunteer_store';

// The fields we save to localStorage
const SAVED_FIELDS = ['isVolunteerSignedIn', 'volunteerAccount'];

// Read saved volunteer data from localStorage (returns undefined if none)
export function loadVolunteerState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return undefined;
    // Data saved by older versions of the app is wrapped in a "state" property
    const data = saved.state || saved;
    return {
      ...initialVolunteerState,
      isVolunteerSignedIn: Boolean(data.isVolunteerSignedIn),
      volunteerAccount: data.volunteerAccount || null
    };
  } catch (error) {
    console.warn('Could not read saved volunteer data:', error);
    return undefined;
  }
}

// Write the volunteer data to localStorage
export function saveVolunteerState(volunteerState) {
  try {
    const dataToSave = {};
    SAVED_FIELDS.forEach((field) => {
      dataToSave[field] = volunteerState[field];
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.warn('Could not save volunteer data:', error);
  }
}

// Creates a new store. Tests call this to get a fresh store each time.
export function createAppStore(volunteerState = loadVolunteerState()) {
  const newStore = configureStore({
    reducer: {
      volunteer: volunteerReducer
    },
    preloadedState: volunteerState ? { volunteer: volunteerState } : undefined
  });

  // Save to localStorage after every action
  newStore.subscribe(() => {
    saveVolunteerState(newStore.getState().volunteer);
  });

  return newStore;
}

// The single store used by the running app (see main.jsx)
export const store = createAppStore();
