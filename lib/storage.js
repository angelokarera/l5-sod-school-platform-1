// Small helper functions for saving data in the browser's localStorage.
//
// IMPORTANT: localStorage only exists in the browser.
// Next.js renders pages on the server first, so "window" is not defined there.
// That is why every function checks "typeof window === 'undefined'" first.

export const USERS_KEY = "smartSchoolUsers";
export const CURRENT_USER_KEY = "smartSchoolCurrentUser";
export const RESULTS_KEY = "smartSchoolResults";
export const PROGRESS_KEY = "smartSchoolProgress";

// Read JSON from localStorage. If nothing is saved, return the fallback value.
export function readStorage(key, fallback) {
  if (typeof window === "undefined") {
    return fallback;
  }
  try {
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Could not read from localStorage:", error);
    return fallback;
  }
}

// Save a JavaScript value as JSON in localStorage.
export function writeStorage(key, value) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Could not save to localStorage:", error);
  }
}

// Remove one key from localStorage.
export function removeStorage(key) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.error("Could not remove from localStorage:", error);
  }
}
