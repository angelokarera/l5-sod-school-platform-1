"use client";

// error.js must be a Client Component because it uses onClick and receives
// the "reset" function from React's error boundary.
// It catches errors in this part of the app and shows a friendly message.

import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <main className="mx-auto max-w-xl px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
        <span className="inline-block rounded-full border border-rose-300 bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
          Error
        </span>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          We could not load this page. Please try again.
        </p>
        {error?.message && (
          <p className="mt-3 rounded-lg bg-rose-50 p-2 text-xs text-rose-800">
            Error details: {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
