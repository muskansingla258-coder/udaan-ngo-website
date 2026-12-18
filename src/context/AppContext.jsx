import React, { createContext, useContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

/**
 * AppContext (Context API)
 * Shared global state for:
 *  - saved Open Library books (bookmarks)
 *  - Activity Calendar RSVPs
 *  - user-created activities (full CRUD: create, read, update, delete)
 *
 * All three lists are persisted to localStorage through the useLocalStorage hook.
 * Actions are wrapped in useCallback and the context value in useMemo so that
 * components using the context only re-render when the data actually changes.
 */
export function AppProvider({ children }) {
  const [savedBooks, setSavedBooks] = useLocalStorage('udaan_saved_books', []);
  const [rsvps, setRsvps] = useLocalStorage('udaan_rsvps', []);
  const [customActivities, setCustomActivities] = useLocalStorage('udaan_custom_activities', []);

  // ----- Saved books -----
  const toggleBookmarkBook = useCallback((book) => {
    setSavedBooks((prev) =>
      prev.some((b) => b.key === book.key)
        ? prev.filter((b) => b.key !== book.key)
        : [...prev, book]
    );
  }, [setSavedBooks]);

  const isBookSaved = useCallback(
    (bookKey) => savedBooks.some((b) => b.key === bookKey),
    [savedBooks]
  );

  // ----- RSVPs -----
  const toggleRSVP = useCallback((eventId) => {
    setRsvps((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  }, [setRsvps]);

  const isRSVPed = useCallback((eventId) => rsvps.includes(eventId), [rsvps]);

  // ----- Custom activities (CRUD) -----
  // CREATE
  const addCustomActivity = useCallback((activity) => {
    const newActivity = {
      ...activity,
      id: `custom-${Date.now()}`,
      isCustom: true,
      createdAt: new Date().toISOString()
    };
    setCustomActivities((prev) => [newActivity, ...prev]);
    return newActivity;
  }, [setCustomActivities]);

  // UPDATE
  const updateCustomActivity = useCallback((id, updatedFields) => {
    setCustomActivities((prev) =>
      prev.map((act) => (act.id === id ? { ...act, ...updatedFields } : act))
    );
  }, [setCustomActivities]);

  // DELETE (also removes any RSVP for that activity)
  const deleteCustomActivity = useCallback((id) => {
    setCustomActivities((prev) => prev.filter((act) => act.id !== id));
    setRsvps((prev) => prev.filter((rId) => rId !== id));
  }, [setCustomActivities, setRsvps]);

  // Value shared with every component that calls useApp()
  const value = useMemo(
    () => ({
      savedBooks,
      toggleBookmarkBook,
      isBookSaved,
      rsvps,
      toggleRSVP,
      isRSVPed,
      customActivities,
      addCustomActivity,
      updateCustomActivity,
      deleteCustomActivity
    }),
    [
      savedBooks, toggleBookmarkBook, isBookSaved,
      rsvps, toggleRSVP, isRSVPed,
      customActivities, addCustomActivity, updateCustomActivity, deleteCustomActivity
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Custom hook to read the context.
 * Throws a clear error if used outside <AppProvider>.
 */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
