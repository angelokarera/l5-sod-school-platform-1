import { Suspense } from "react";
import PracticeClient from "../../components/PracticeClient";

export const metadata = {
  title: "Practice Questions | Smart School",
  description: "Search and practise national examination multiple-choice questions.",
};

// useSearchParams() inside PracticeClient needs a Suspense boundary
// when Next.js uses cacheComponents.
export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-4xl px-4 py-10 text-sm text-slate-600 sm:px-6">
          Loading practice questions...
        </main>
      }
    >
      <PracticeClient />
    </Suspense>
  );
}
