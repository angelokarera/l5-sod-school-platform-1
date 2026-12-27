"use client";

// "use client" is needed because this component uses useState and onClick.
// In Next.js App Router, interactive components must be Client Components.

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCurrentUser, logOutUser } from "../lib/auth";

// Props:
//   brand - the text shown on the left
//   links - an array like [{ href: "/", label: "Home" }, ...]
export default function Navbar({ brand = "Smart School", links = [] }) {
  // useState remembers whether the mobile menu is open or closed.
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const router = useRouter();

  // useEffect reads the saved logged-in user after the page loads in the browser.
  // It also listens for login/logout events so the Navbar updates immediately.
  // The 0ms timer waits for the first render so server and browser HTML match.
  useEffect(() => {
    const updateUser = () => setCurrentUser(getCurrentUser());
    const timer = setTimeout(updateUser, 0);

    window.addEventListener("smartSchoolAuthChanged", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("smartSchoolAuthChanged", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  // Simple logout function: clear the saved user and return to the homepage.
  function handleLogout() {
    logOutUser();
    setCurrentUser(null);
    setMenuOpen(false);
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-bold text-indigo-700 sm:text-lg"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-xs font-bold text-white">
            SS
          </span>
          <span>{brand}</span>
        </Link>

        {/* Desktop navigation: hidden on phones/tablets, shown from large screens up */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Show who is logged in and a Logout button when a user is saved */}
        {currentUser && (
          <div className="hidden items-center gap-2 lg:flex">
            <span className="max-w-28 truncate text-xs font-medium text-slate-600">
              Hi, {currentUser.fullName.split(" ")[0]}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              Logout
            </button>
          </div>
        )}

        {/* Mobile menu button: shown on phones/tablets, hidden on large screens up */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile links: only rendered when menuOpen is true (conditional rendering) */}
      {menuOpen && (
        <ul className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {link.label}
              </Link>
            </li>
          ))}

          {currentUser && (
            <li className="mt-2 border-t border-slate-100 pt-2">
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="truncate text-sm text-slate-600">
                  Hi, {currentUser.fullName}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700"
                >
                  Logout
                </button>
              </div>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
