import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext(null);

/**
 * AppContext: Shared global state for saved books, RSVPs, and custom activities.
 */
export function AppProvider({ children }) {
  const [savedBooks, setSavedBooks] = useLocalStorage('udaan_saved_books', []);
  const [rsvps, setRsvps] = useLocalStorage('udaan_rsvps', []);
  const [customActivities, setCustomActivities] = useLocalStorage('udaan_custom_activities', []);

  const toggleBookmarkBook = (book) => {
    setSavedBooks((prev) =>
      prev.some((b) => b.key === book.key)
        ? prev.filter((b) => b.key !== book.key)
        : [...prev, book]
    );
  };

  const isBookSaved = (bookKey) => savedBooks.some((b) => b.key === bookKey);

  const toggleRSVP = (eventId) => {
    setRsvps((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const isRSVPed = (eventId) => rsvps.includes(eventId);

  const addCustomActivity = (activity) => {
    const newActivity = {
      ...activity,
      id: `custom-${Date.now()}`,
      isCustom: true,
      createdAt: new Date().toISOString()
    };
    setCustomActivities((prev) => [newActivity, ...prev]);
    return newActivity;
  };

  const updateCustomActivity = (id, updatedFields) => {
    setCustomActivities((prev) =>
      prev.map((act) => (act.id === id ? { ...act, ...updatedFields } : act))
    );
  };

  const deleteCustomActivity = (id) => {
    setCustomActivities((prev) => prev.filter((act) => act.id !== id));
    setRsvps((prev) => prev.filter((rId) => rId !== id));
  };

  return (
    <AppContext.Provider
      value={{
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
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
