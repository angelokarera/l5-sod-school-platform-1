"use client";

// "use client" is required because this page uses useState and form events.

import { useState } from "react";
import Link from "next/link";
import { getUsers, registerUser } from "../../lib/auth";

const emptyForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterPage() {
  // useState stores each controlled input value.
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // One onChange function handles all four inputs.
  // event.target.name tells us which input changed.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setError("");
  }

  // onSubmit runs when the student clicks the Register button.
  function handleSubmit(event) {
    event.preventDefault(); // Stop the browser from reloading the page.

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();

    // Required field validation
    if (!fullName || !email || !form.password || !form.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    // Simple email format check
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailIsValid) {
      setError("Please enter a valid email address, for example name@school.rw.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Password and confirm password do not match.");
      return;
    }

    const emailAlreadyUsed = getUsers().some((user) => user.email === email);
    if (emailAlreadyUsed) {
      setError("This email is already registered. Please log in instead.");
      return;
    }

    registerUser({ fullName, email, password: form.password });
    setSuccess("Registration successful! You can now log in.");
    setForm(emptyForm);
  }

  return (
    <main className="mx-auto max-w-md px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Create Your Account</h1>
        <p className="mt-2 text-sm text-slate-600">
          Register to save your quiz results and learning progress.
        </p>

        {/* Security notice required for this educational demo */}
        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
          <strong>Demo only:</strong> accounts are saved in your browser&apos;s
          localStorage, which is not secure. Do not use a real password or
          personal information.
        </div>

        {/* Conditional rendering: show an error only when error is not empty */}
        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800"
          >
            {error}
          </p>
        )}

        {success && (
          <div
            role="status"
            className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800"
          >
            <p>{success}</p>
            <Link href="/login" className="mt-2 inline-block font-semibold underline">
              Go to Login →
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Nkusi Karera Ange"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="student@school.rw"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Password (at least 6 characters)
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Use a demo password only"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat your password"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Register
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-indigo-700 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
