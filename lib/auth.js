// Simple demo authentication using localStorage.
//
// SECURITY WARNING:
// This is ONLY for a school assignment and local demonstration.
// localStorage is visible to anyone using the browser and is NOT secure.
// Never use real passwords or personal information here.
// A real application needs a proper backend with hashed passwords.

import {
  USERS_KEY,
  CURRENT_USER_KEY,
  readStorage,
  writeStorage,
  removeStorage,
} from "./storage";

// Return the array of registered demo users (or an empty array).
export function getUsers() {
  return readStorage(USERS_KEY, []);
}

// Add a new demo user and return the public user info (without the password).
export function registerUser({ fullName, email, password }) {
  const users = getUsers();
  const newUser = {
    id: "user-" + Date.now(),
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    password: password,
  };

  writeStorage(USERS_KEY, [...users, newUser]);
  return { id: newUser.id, fullName: newUser.fullName, email: newUser.email };
}

// Check if email and password match one saved user.
export function findUserForLogin(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  return getUsers().find(
    (user) => user.email === cleanEmail && user.password === password
  );
}

// Get the user who is currently logged in (or null).
export function getCurrentUser() {
  return readStorage(CURRENT_USER_KEY, null);
}

// Tell other components (like the Navbar) that login or logout happened.
function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("smartSchoolAuthChanged"));
  }
}

// Remember the logged-in user so other pages can read their name.
export function logInUser(user) {
  writeStorage(CURRENT_USER_KEY, {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
  });
  notifyAuthChange();
}

// Simple logout: delete the saved current user.
export function logOutUser() {
  removeStorage(CURRENT_USER_KEY);
  notifyAuthChange();
}
