"use client";

// Full student dashboard (Stage 4).
// It reads the logged-in user, saved quiz results and learning progress
// from localStorage using useEffect, so everything survives a refresh.

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ProgressBar from "../../components/ProgressBar";
import { getCurrentUser, logOutUser } from "../../lib/auth";
import { getLearningProgress, getQuizResults } from "../../lib/progress";
import { subjects, getSubjectById } from "../../data/subjects";
import { getQuestionsBySubject } from "../../data/questions";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);
  const [progress, setProgress] = useState({ studiedSubjects: [], lastTopic: null });
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();

  // A helper function that reads everything saved in localStorage.
  function loadSavedData() {
    setUser(getCurrentUser());
    setResults(getQuizResults());
    setProgress(getLearningProgress());
    setLoaded(true);
  }

  useEffect(() => {
    // The 0ms timer waits for the first render so server and browser HTML match.
    const timer = setTimeout(loadSavedData, 0);
    window.addEventListener("smartSchoolAuthChanged", loadSavedData);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("smartSchoolAuthChanged", loadSavedData);
    };
  }, []);

  function handleLogout() {
    logOutUser();
    setUser(null);
    router.push("/");
  }

  // Conditional rendering 1: wait until localStorage has been read.
  if (!loaded) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="text-sm text-slate-600">Loading your dashboard...</p>
      </main>
    );
  }

  // Conditional rendering 2: no logged-in user.
  if (!user) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Please log in to see your dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Your saved quiz results and progress appear here after you log in.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Go to Login
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Register
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Values calculated from saved data
  const completedQuizzes = results.length;
  const latestScore = completedQuizzes > 0 ? `${results[0].percentage}%` : "—";
  const overallProgress =
    completedQuizzes > 0
      ? Math.round(
          results.reduce((total, item) => total + item.percentage, 0) /
            completedQuizzes
        )
      : 0;

  const studiedSubjects = subjects.filter((subject) =>
    progress.studiedSubjects.includes(subject.id)
  );
  const lastTopic = progress.lastTopic;
  const lastTopicSubject = lastTopic
    ? getSubjectById(lastTopic.subjectId)
    : null;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Welcome and student information */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome, {user.fullName}!
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {user.email} · L5 SODA Revision Dashboard
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
        >
          Logout
        </button>
      </div>

      {/* Summary numbers */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Completed quizzes
          </p>
          <p className="mt-2 text-3xl font-extrabold text-indigo-700">
            {completedQuizzes}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Latest quiz score
          </p>
          <p className="mt-2 text-3xl font-extrabold text-indigo-700">
            {latestScore}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Overall learning progress
          </p>
          <p className="mt-2 text-3xl font-extrabold text-indigo-700">
            {overallProgress}%
          </p>
        </div>
      </section>

      {/* Progress bar */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <ProgressBar
          value={overallProgress}
          label="Average score across your saved quizzes"
        />
      </section>

      {/* Continue learning from where the student stopped */}
      <section className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
        <h2 className="text-lg font-bold text-indigo-900">
          Continue Learning
        </h2>
        {lastTopic && lastTopicSubject ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-indigo-900">
                Last saved topic: <strong>{lastTopic.title}</strong> in{" "}
                <strong>{lastTopicSubject.name}</strong>
              </p>
              <p className="mt-1 text-xs text-indigo-700">
                Open the subject to continue from your notes and practise.
              </p>
            </div>
            <Link
              href={`/subjects/${lastTopic.subjectId}`}
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Continue here →
            </Link>
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-indigo-800">
              No saved topic yet. Open a subject and click{" "}
              <strong>Mark topic as studied</strong> to save where you stopped.
            </p>
            <Link
              href="/subjects"
              className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Browse Subjects →
            </Link>
          </div>
        )}
      </section>

      {/* Subjects being studied */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          Subjects Being Studied
        </h2>
        {studiedSubjects.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6">
            <p className="text-sm text-slate-600">
              You have not started any subject yet. Save a topic or complete a
              quiz to see your subjects here.
            </p>
            <Link
              href="/subjects"
              className="mt-3 inline-block text-sm font-semibold text-indigo-700 hover:underline"
            >
              Explore subjects →
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {studiedSubjects.map((subject) => (
              <div
                key={subject.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl">
                    {subject.icon}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900">{subject.name}</h3>
                    <p className="text-xs text-slate-500">
                      {getQuestionsBySubject(subject.id).length} questions
                    </p>
                  </div>
                </div>
                <Link
                  href={`/subjects/${subject.id}`}
                  className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline"
                >
                  Open notes →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved quiz results */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">
            Saved Quiz Results
          </h2>
          <Link
            href="/quiz"
            className="text-sm font-semibold text-indigo-700 hover:underline"
          >
            Take another quiz →
          </Link>
        </div>

        {results.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white p-6">
            <p className="text-sm text-slate-600">
              No quiz results saved yet. Complete a quiz and your score will
              appear here and stay after refreshing the page.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {results.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.subjectName}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.date} · {item.correct} of {item.total} correct ·{" "}
                    {item.wrong} wrong
                  </p>
                </div>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-800">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
