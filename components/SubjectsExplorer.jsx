"use client";

// This component owns the search and subject filter state for the Subjects page.
// It searches subject names, descriptions, topic titles and topic summaries.

import { useState } from "react";
import SubjectCard from "./SubjectCard";
import SearchFilter from "./SearchFilter";
import { subjects } from "../data/subjects";

export default function SubjectsExplorer() {
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");

  const term = search.trim().toLowerCase();

  // Search and filter work together: a subject must pass BOTH checks.
  const filteredSubjects = subjects.filter((subject) => {
    const matchesFilter =
      subjectFilter === "all" || subject.id === subjectFilter;

    const textToSearch = [
      subject.name,
      subject.description,
      ...subject.topics.map((topic) => `${topic.title} ${topic.summary}`),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = term === "" || textToSearch.includes(term);
    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        subject={subjectFilter}
        onSubjectChange={setSubjectFilter}
        subjects={subjects}
        resultCount={filteredSubjects.length}
        resultLabel={filteredSubjects.length === 1 ? "subject" : "subjects"}
      />

      {filteredSubjects.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-base font-semibold text-slate-800">
            No subjects or topics found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try another search word or clear your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSubjectFilter("all");
            }}
            className="mt-4 min-h-10 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSubjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      )}
    </>
  );
}
