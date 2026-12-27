"use client";

// Controlled login form using useState, useEffect and onSubmit.

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { findUserForLogin, getCurrentUser, logInUser } from "../../lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const router = useRouter();

  // useEffect runs after the page loads in the browser.
  // This is the safe place to read localStorage (never during server rendering).
  // The 0ms timer waits for the first render to finish before updating state.
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentUser(getCurrentUser());
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    const user = findUserForLogin(email, password);
    if (!user) {
      setError("Incorrect email or password. Please try again or register.");
      return;
    }

    logInUser(user);
    setError("");
    router.push("/dashboard");
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Student Login</h1>
        <p className="mt-2 text-sm text-slate-600">
          Log in to view your dashboard and saved progress.
        </p>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
          <strong>Demo only:</strong> localStorage authentication is not secure
          enough for a real website. Use demo details only.
        </div>

        {currentUser && (
          <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-sm text-indigo-900">
            You are already logged in as <strong>{currentUser.fullName}</strong>.{" "}
            <Link href="/dashboard" className="font-semibold underline">
              Go to Dashboard →
            </Link>
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800"
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              placeholder="student@school.rw"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              placeholder="Your demo password"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Log in
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          New student?{" "}
          <Link href="/register" className="font-semibold text-indigo-700 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
