import Link from "next/link";

// This component is reusable because it receives all its data through props.
// We use <SubjectCard subject={oneSubject} /> for every subject in our array.
export default function SubjectCard({ subject }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl">
          {subject.icon}
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${subject.badgeClass}`}
        >
          {subject.topics.length} topics
        </span>
      </div>

      <h3 className="mt-4 text-xl font-bold text-slate-900">{subject.name}</h3>
      <p className="mt-2 grow text-sm leading-6 text-slate-600">
        {subject.description}
      </p>

      {/* map() turns our topics array into a list of <li> elements.
          Each <li> needs a unique key, so we use topic.id. */}
      <ul className="mt-4 space-y-1 border-t border-slate-100 pt-4">
        {subject.topics.map((topic) => (
          <li key={topic.id} className="text-sm text-slate-700">
            • {topic.title}
          </li>
        ))}
      </ul>

      <Link
        href={`/subjects/${subject.id}`}
        className="mt-5 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        View learning materials →
      </Link>
    </article>
  );
}
