"use client";

// Reusable search and filter bar.
// It does not do the filtering itself. The parent page owns the state,
// and this component simply calls the onChange functions when values change.

import Link from "next/link";

export default function SearchFilter({
  search,
  onSearchChange,
  subject,
  onSubjectChange,
  difficulty,
  onDifficultyChange,
  showDifficulty = false,
  subjects = [],
  resultCount,
  resultLabel = "results",
}) {
  function clearAll() {
    onSearchChange("");
    onSubjectChange("all");
    if (onDifficultyChange) onDifficultyChange("all");
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="search-box" className="block text-xs font-semibold text-slate-600">
            Search
          </label>
          <input
            id="search-box"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search subjects, topics or questions..."
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label htmlFor="subject-filter" className="block text-xs font-semibold text-slate-600">
            Subject filter
          </label>
          <select
            id="subject-filter"
            value={subject}
            onChange={(event) => onSubjectChange(event.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            <option value="all">All subjects</option>
            {subjects.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {showDifficulty && (
          <div>
            <label htmlFor="difficulty-filter" className="block text-xs font-semibold text-slate-600">
              Difficulty filter
            </label>
            <select
              id="difficulty-filter"
              value={difficulty}
              onChange={(event) => onDifficultyChange(event.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            >
              <option value="all">All difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <span>
          Showing <strong>{resultCount}</strong> {resultLabel}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex min-h-10 items-center rounded-lg px-2 font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Clear filters
          </button>
          <Link
            href="/subjects"
            className="inline-flex min-h-10 items-center rounded-lg px-2 font-semibold text-slate-600 hover:bg-slate-50"
          >
            All subjects →
          </Link>
        </div>
      </div>
    </div>
  );
}
