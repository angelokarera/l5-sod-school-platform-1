"use client";

// Practice mode: students pick an option and check one question at a time.
// Search, subject filter and difficulty filter all work together here.

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import QuizQuestion from "./QuizQuestion";
import SearchFilter from "./SearchFilter";
import { subjects, getSubjectById } from "../data/subjects";
import { questions } from "../data/questions";

export default function PracticeClient() {
  const searchParams = useSearchParams();

  // useState stores the search text, the two filters and student answers.
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState(
    searchParams.get("subject") || "all"
  );
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState({});

  const term = search.trim().toLowerCase();

  // A question must pass ALL THREE checks to be shown.
  const filteredQuestions = questions.filter((question) => {
    const matchesSubject =
      subjectFilter === "all" || question.subjectId === subjectFilter;
    const matchesDifficulty =
      difficultyFilter === "all" || question.difficulty === difficultyFilter;

    const textToSearch = [
      question.question,
      getSubjectById(question.subjectId)?.name || "",
      ...question.options.map((option) => option.text),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = term === "" || textToSearch.includes(term);
    return matchesSubject && matchesDifficulty && matchesSearch;
  });

  // Count how many checked answers are correct.
  const checkedIds = Object.keys(checked);
  const correctChecked = checkedIds.filter((id) => {
    const question = questions.find((item) => item.id === id);
    return question && answers[id] === question.correctAnswer;
  }).length;

  function handleSelect(questionId, optionId) {
    setAnswers({ ...answers, [questionId]: optionId });

    // If the student changes an answer, remove the old check so they can retry.
    if (checked[questionId]) {
      const nextChecked = { ...checked };
      delete nextChecked[questionId];
      setChecked(nextChecked);
    }
  }

  function checkAnswer(questionId) {
    if (!answers[questionId]) return;
    setChecked({ ...checked, [questionId]: true });
  }

  function resetAnswers() {
    setAnswers({});
    setChecked({});
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Practice Questions
      </h1>
      <p className="mt-2 text-sm text-slate-600 sm:text-base">
        Choose an answer, then click <strong>Check answer</strong> to see the
        correct answer and explanation. Use search and filters to find questions.
      </p>

      <div className="mt-6">
        <SearchFilter
          search={search}
          onSearchChange={setSearch}
          subject={subjectFilter}
          onSubjectChange={setSubjectFilter}
          difficulty={difficultyFilter}
          onDifficultyChange={setDifficultyFilter}
          showDifficulty
          subjects={subjects}
          resultCount={filteredQuestions.length}
          resultLabel={filteredQuestions.length === 1 ? "question" : "questions"}
        />
      </div>

      {checkedIds.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-900">
          <span>
            Checked <strong>{checkedIds.length}</strong> · Correct{" "}
            <strong>{correctChecked}</strong>
          </span>
          <button
            type="button"
            onClick={resetAnswers}
            className="inline-flex min-h-10 items-center rounded-lg px-2 font-semibold text-indigo-900 underline hover:bg-indigo-100"
          >
            Reset answers
          </button>
        </div>
      )}

      {filteredQuestions.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-base font-semibold text-slate-800">
            No questions found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try a different word, subject or difficulty.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSubjectFilter("all");
              setDifficultyFilter("all");
            }}
            className="mt-4 min-h-10 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Clear filters
          </button>
        </div>
      ) : (
        // Questions are organised by subject with a heading for each subject.
        subjects.map((subject) => {
          const list = filteredQuestions.filter(
            (question) => question.subjectId === subject.id
          );
          if (list.length === 0) return null;

          return (
            <section key={subject.id} className="mt-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-2xl">{subject.icon}</span>
                <h2 className="text-xl font-bold text-slate-900">
                  {subject.name}
                </h2>
                <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
                  {list.length} questions
                </span>
              </div>

              <div className="mt-4 space-y-5">
                {list.map((question, index) => (
                  <div key={question.id}>
                    <QuizQuestion
                      question={question}
                      number={index + 1}
                      total={list.length}
                      selectedAnswer={answers[question.id]}
                      onSelect={(optionId) =>
                        handleSelect(question.id, optionId)
                      }
                      submitted={Boolean(checked[question.id])}
                      correctAnswer={question.correctAnswer}
                    />

                    <div className="mt-2 flex flex-wrap items-center gap-3 pl-1">
                      <button
                        type="button"
                        disabled={!answers[question.id] || checked[question.id]}
                        onClick={() => checkAnswer(question.id)}
                        className="min-h-10 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Check answer
                      </button>

                      {checked[question.id] && (
                        <span
                          className={`text-xs font-semibold ${
                            answers[question.id] === question.correctAnswer
                              ? "text-emerald-700"
                              : "text-rose-700"
                          }`}
                        >
                          {answers[question.id] === question.correctAnswer
                            ? "✓ Correct!"
                            : `✕ Correct answer is ${question.correctAnswer.toUpperCase()}`}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })
      )}
    </main>
  );
}
