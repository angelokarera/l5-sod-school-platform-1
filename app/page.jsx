import Link from "next/link";
import SubjectCard from "../components/SubjectCard";
import { subjects } from "../data/subjects";
import { questions } from "../data/questions";

// This is the homepage. It opens at the root URL: http://localhost:3000/
// It is a Server Component because it does not need useState or useEffect.
export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero section */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-600 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
        <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
          L5 SODA · National Examination Revision
        </span>

        <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          Smart School Learning and National Examination Revision Platform
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-100 sm:text-lg">
          Read short learning notes, practise exam-style multiple-choice
          questions, take interactive quizzes and see your progress in one
          simple place.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/practice"
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Start Practising →
          </Link>
          <Link
            href="/quiz"
            className="rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Take a Quiz
          </Link>
          <Link
            href="/subjects"
            className="rounded-xl px-5 py-3 text-sm font-semibold text-indigo-100 underline-offset-4 hover:underline"
          >
            Browse Subjects
          </Link>
        </div>
      </section>

      {/* Quick numbers */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-3xl font-extrabold text-indigo-700">
            {subjects.length}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            Learning subjects
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-3xl font-extrabold text-indigo-700">
            {questions.length}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            Practice questions
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-3xl font-extrabold text-indigo-700">100%</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            Automatic quiz marking
          </p>
        </div>
      </section>

      {/* Subjects section: map() creates one card per subject */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Explore Learning Subjects
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Choose a subject to read its topics and short revision notes.
            </p>
          </div>
          <Link
            href="/subjects"
            className="text-sm font-semibold text-indigo-700 hover:underline"
          >
            See all subjects →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          How to Use the Platform
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-sm font-bold text-indigo-700">
              1
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Create your account
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Register with your name, email and a demo password, then log in.
            </p>
            <Link
              href="/register"
              className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline"
            >
              Register now →
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-sm font-bold text-indigo-700">
              2
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Learn and practise
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Read notes for each subject and search or filter practice
              questions by subject and difficulty.
            </p>
            <Link
              href="/subjects"
              className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline"
            >
              Open subjects →
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-sm font-bold text-indigo-700">
              3
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              Take quizzes and track progress
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Submit your answers for automatic marking and view your saved
              results on the dashboard.
            </p>
            <Link
              href="/dashboard"
              className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline"
            >
              View dashboard →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
