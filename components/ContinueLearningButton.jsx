"use client";

// Small button on each topic card. When clicked, it saves this topic
// as the student's last studied topic in localStorage.

import { useState } from "react";
import { markTopicAsStudied } from "../lib/progress";

export default function ContinueLearningButton({ subjectId, topicTitle }) {
  const [saved, setSaved] = useState(false);

  function handleClick() {
    markTopicAsStudied(subjectId, topicTitle);
    setSaved(true);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={saved}
      className={`mt-4 min-h-10 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
        saved
          ? "cursor-default bg-emerald-100 text-emerald-800"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
      }`}
    >
      {saved ? "✓ Saved — continue here later" : "Mark topic as studied"}
    </button>
  );
}
