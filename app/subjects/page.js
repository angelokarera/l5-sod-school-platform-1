import Link from "next/link";
import SubjectsExplorer from "../../components/SubjectsExplorer";
import { subjects } from "../../data/subjects";
import { getQuestionsBySubject } from "../../data/questions";

// This page is a Server Component. It passes no props to SubjectsExplorer
// because SubjectsExplorer imports the data itself and manages search state.

export const metadata = {
  title: "Subjects | Smart School",
  description: "Browse subjects, search topics and open learning materials.",
};

export default function SubjectsPage() {
  const totalQuestions = getQuestionsBySubject().length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Learning Subjects
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Search subjects or topics, then read the notes. We have{" "}
            {subjects.length} subjects and {totalQuestions} exam-style questions.
          </p>
        </div>
        <Link
          href="/practice"
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Practise Questions →
        </Link>
      </div>

      <div className="mt-8">
        <SubjectsExplorer />
      </div>

      <div className="mt-10 rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
        <h2 className="text-lg font-bold text-indigo-900">
          Ready to test yourself?
        </h2>
        <p className="mt-2 text-sm text-indigo-800">
          Each subject has 12 multiple-choice questions with automatic marking.
        </p>
        <Link
          href="/quiz"
          className="mt-4 inline-flex rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Take an Interactive Quiz →
        </Link>
      </div>
    </main>
  );
}
