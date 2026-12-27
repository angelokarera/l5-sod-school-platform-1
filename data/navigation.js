// This file holds the links shown in the navigation bar.
// Keeping links in one array means we only write them once.
// Each link has a stable "href" that we can use as a React key.

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/subjects", label: "Subjects" },
  { href: "/practice", label: "Practice" },
  { href: "/quiz", label: "Quiz" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/login", label: "Login" },
];
