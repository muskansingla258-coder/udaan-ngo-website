import { useEffect } from 'react';

/**
 * Custom Hook: useEscapeKey
 * Closes active dialogs/modals when the user presses Escape.
 */
export function useEscapeKey(isActive, onEscape) {
  useEffect(() => {
    if (!isActive) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEscape();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, onEscape]);
}
