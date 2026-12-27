import { Suspense } from "react";
import QuizClient from "../../components/QuizClient";

export const metadata = {
  title: "Interactive Quiz | Smart School",
  description: "Take an interactive quiz with automatic marking and saved results.",
};

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-3xl px-4 py-10 text-sm text-slate-600 sm:px-6">
          Loading quiz...
        </main>
      }
    >
      <QuizClient />
    </Suspense>
  );
}
