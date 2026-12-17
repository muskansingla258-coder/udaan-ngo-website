/**
 * Shared validation & localStorage helpers to keep page forms concise and readable.
 */

export const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email.trim());

export const isValidPhone = (phone) => /^[+\d\s()-]{7,20}$/.test(phone.trim());

export function appendToStorageList(key, entry) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.push(entry);
    localStorage.setItem(key, JSON.stringify(list));
  } catch (err) {
    console.error(`Failed to save to ${key}:`, err);
  }
}
