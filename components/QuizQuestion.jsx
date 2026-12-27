// QuizQuestion is a presentational component: it displays one question
// and tells its parent when the student picks an option.
// Props:
//   question       - the question object from data/questions.js
//   selectedAnswer - the option id the student chose ("a", "b", "c" or "d")
//   onSelect       - function to call when an option button is clicked
//   submitted      - true after the student submits the quiz
//   correctAnswer  - the correct option id (used for feedback)
//   number         - question number, for example 1
//   total          - total number of questions

export default function QuizQuestion({
  question,
  selectedAnswer,
  onSelect,
  submitted = false,
  correctAnswer,
  number,
  total,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
          Question {number} of {total}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700">
          {question.difficulty}
        </span>
      </div>

      <h3 className="mt-3 text-base font-semibold leading-7 text-slate-900 sm:text-lg">
        {question.question}
      </h3>

      <div className="mt-4 space-y-2.5">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option.id;
          const isCorrect = submitted && option.id === correctAnswer;
          const isWrongSelected =
            submitted && isSelected && option.id !== correctAnswer;

          // Conditional classes give instant visual feedback.
          let optionClass =
            "border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50";
          if (isCorrect) {
            optionClass = "border-emerald-500 bg-emerald-50";
          } else if (isWrongSelected) {
            optionClass = "border-rose-500 bg-rose-50";
          } else if (isSelected) {
            optionClass = "border-indigo-600 bg-indigo-50";
          }

          return (
            <button
              key={option.id}
              type="button"
              disabled={submitted}
              onClick={() => onSelect(option.id)}
              aria-pressed={isSelected}
              className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition disabled:cursor-not-allowed ${optionClass}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-xs font-bold text-slate-800">
                {option.label}
              </span>
              <span className="grow text-slate-800">{option.text}</span>
              {isCorrect && (
                <span className="shrink-0 text-xs font-bold text-emerald-700">
                  ✓ Correct
                </span>
              )}
              {isWrongSelected && (
                <span className="shrink-0 text-xs font-bold text-rose-700">
                  ✕ Wrong
                </span>
              )}
            </button>
          );
        })}
      </div>

      {submitted && (
        <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
          <span className="font-semibold">Explanation: </span>
          {question.explanation}
        </p>
      )}
    </div>
  );
}
