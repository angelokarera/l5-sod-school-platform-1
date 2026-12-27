import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContinueLearningButton from "../../../components/ContinueLearningButton";
import { subjects, getSubjectById } from "../../../data/subjects";
import { getQuestionsBySubject } from "../../../data/questions";

// This is a DYNAMIC ROUTE: app/subjects/[id]/page.js
// The [id] folder means the URL can change, for example:
//   /subjects/mathematics  -> id = "mathematics"
//   /subjects/english      -> id = "english"
//   /subjects/science      -> id = "science"

// generateStaticParams() tells Next.js which ids exist so it can build them ahead of time.
export function generateStaticParams() {
  return subjects.map((subject) => ({ id: subject.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const subject = getSubjectById(id);
  return {
    title: subject ? `${subject.name} | Smart School` : "Subject not found",
    description: subject?.description,
  };
}

// In Next.js 15 and 16, "params" is a Promise, so we use "await params".
// With cacheComponents enabled, Next.js asks us to await URL data inside
// a <Suspense> boundary so navigation can stay instant.
export default function SubjectDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
          <p className="text-sm text-slate-600">Loading subject notes...</p>
        </main>
      }
    >
      <SubjectDetails paramsPromise={params} />
    </Suspense>
  );
}

async function SubjectDetails({ paramsPromise }) {
  const { id } = await paramsPromise;
  const subject = getSubjectById(id);

  // If the URL has an unknown id, show our friendly 404 page.
  if (!subject) {
    notFound();
  }

  const questionCount = getQuestionsBySubject(subject.id).length;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      {/* Clear way to go back */}
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:underline"
      >
        ← Back to Subjects
      </Link>

      {/* Subject heading */}
      <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
              {subject.icon}
            </span>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {subject.name}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {subject.description}
              </p>
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${subject.badgeClass}`}
          >
            {subject.topics.length} topics · {questionCount} questions
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/practice?subject=${subject.id}`}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Practise {subject.name} Questions →
          </Link>
          <Link
            href={`/quiz?subject=${subject.id}`}
            className="rounded-xl border border-indigo-200 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Take {subject.name} Quiz
          </Link>
        </div>
      </section>

      {/* Learning topics: map() with stable topic.id keys */}
      <section className="mt-8">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
          Learning Materials and Short Notes
        </h2>

        <div className="mt-5 space-y-5">
          {subject.topics.map((topic, index) => (
            <article
              key={topic.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {topic.title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {topic.summary}
              </p>

              <h4 className="mt-4 text-sm font-semibold text-slate-800">
                Key points to remember
              </h4>
              <ul className="mt-2 space-y-1.5">
                {topic.keyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2 text-sm leading-6 text-slate-700"
                  >
                    <span className="font-bold text-indigo-600">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
                <strong>Example: </strong>
                {topic.example}
              </p>

              <ContinueLearningButton
                subjectId={subject.id}
                topicTitle={topic.title}
              />
            </article>
          ))}
        </div>
      </section>

      <div className="mt-8 text-center">
        <Link
          href="/subjects"
          className="text-sm font-semibold text-indigo-700 hover:underline"
        >
          ← Back to Subjects
        </Link>
      </div>
    </main>
  );
}
