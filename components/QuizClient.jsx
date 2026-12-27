"use client";

// Interactive quiz:
// 1. Choose a subject, difficulty and number of questions.
// 2. Select answers (you can change them before submitting).
// 3. Click Submit to end the quiz and lock all answers.
// 4. See automatic marking and save the result in localStorage.

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import QuizQuestion from "./QuizQuestion";
import ProgressBar from "./ProgressBar";
import { subjects, getSubjectById } from "../data/subjects";
import { questions } from "../data/questions";
import { saveQuizResult } from "../lib/progress";

function getPerformanceMessage(percentage) {
  if (percentage >= 80) return "Excellent work! You are ready for the examination.";
  if (percentage >= 60) return "Good job! Review the questions you missed to improve.";
  if (percentage >= 40) return "Fair result. Keep practising and reading the notes.";
  return "Keep going! Revisit the learning materials and try again.";
}

export default function QuizClient() {
  const searchParams = useSearchParams();

  // Setup state
  const [setupSubject, setSetupSubject] = useState(
    searchParams.get("subject") || "all"
  );
  const [setupDifficulty, setSetupDifficulty] = useState("all");
  const [setupLength, setSetupLength] = useState("5");

  // Active quiz state
  const [activeQuestions, setActiveQuestions] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // Questions that match the setup choices
  const availableQuestions = questions.filter((question) => {
    const matchesSubject =
      setupSubject === "all" || question.subjectId === setupSubject;
    const matchesDifficulty =
      setupDifficulty === "all" || question.difficulty === setupDifficulty;
    return matchesSubject && matchesDifficulty;
  });

  function handleStart() {
    const chosen = availableQuestions.slice(0, Number(setupLength));
    if (chosen.length === 0) return;
    setActiveQuestions(chosen);
    setAnswers({});
    setSubmitted(false);
    setResult(null);
  }

  function handleSelect(questionId, optionId) {
    // Cannot change answers after submission.
    if (submitted) return;
    setAnswers({ ...answers, [questionId]: optionId });
  }

  function handleSubmit() {
    if (submitted || !activeQuestions) return;

    const total = activeQuestions.length;
    const correct = activeQuestions.filter(
      (question) => answers[question.id] === question.correctAnswer
    ).length;
    const wrong = total - correct;

    // Required assignment formula: Score = (Correct Answers / Total Questions) × 100
    const percentage = Math.round((correct / total) * 100);

    const subjectName =
      setupSubject === "all"
        ? "All subjects"
        : getSubjectById(setupSubject)?.name || setupSubject;

    const saved = saveQuizResult({
      subjectId: setupSubject,
      subjectName,
      total,
      correct,
      wrong,
      percentage,
    });

    setResult(saved);
    setSubmitted(true);
  }

  function handleNewQuiz() {
    setActiveQuestions(null);
    setAnswers({});
    setSubmitted(false);
    setResult(null);
  }

  // ---------- SCREEN 1: QUIZ SETUP ----------
  if (!activeQuestions) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Interactive Quiz
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Set up your quiz, choose your answers, then submit for automatic
          marking. Your score is saved on this device.
        </p>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="quiz-subject" className="block text-xs font-semibold text-slate-600">
                Subject
              </label>
              <select
                id="quiz-subject"
                value={setupSubject}
                onChange={(event) => setSetupSubject(event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
              >
                <option value="all">All subjects</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quiz-difficulty" className="block text-xs font-semibold text-slate-600">
                Difficulty
              </label>
              <select
                id="quiz-difficulty"
                value={setupDifficulty}
                onChange={(event) => setSetupDifficulty(event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
              >
                <option value="all">All difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div>
              <label htmlFor="quiz-length" className="block text-xs font-semibold text-slate-600">
                Number of questions
              </label>
              <select
                id="quiz-length"
                value={setupLength}
                onChange={(event) => setSetupLength(event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
              >
                <option value="5">5 questions</option>
                <option value="10">10 questions</option>
                <option value="20">20 questions</option>
              </select>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-600">
            <strong>{Math.min(Number(setupLength), availableQuestions.length)}</strong>{" "}
            questions will be in your quiz.
          </p>

          {availableQuestions.length === 0 ? (
            <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
              No questions match those choices. Please select another subject or
              difficulty.
            </p>
          ) : (
            <button
              type="button"
              onClick={handleStart}
              className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Start Quiz →
            </button>
          )}
        </section>
      </main>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const total = activeQuestions.length;

  // ---------- SCREEN 2: QUIZ IN PROGRESS ----------
  if (!submitted) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Quiz in Progress
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Answered {answeredCount} of {total} questions. You can change
              answers before submitting.
            </p>
          </div>
          <button
            type="button"
            onClick={handleNewQuiz}
            className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Change quiz setup
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <ProgressBar
            value={Math.round((answeredCount / total) * 100)}
            label="Questions answered"
          />
        </div>

        <div className="mt-6 space-y-5">
          {activeQuestions.map((question, index) => (
            <QuizQuestion
              key={question.id}
              question={question}
              number={index + 1}
              total={total}
              selectedAnswer={answers[question.id]}
              onSelect={(optionId) => handleSelect(question.id, optionId)}
              submitted={false}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-600">
            {answeredCount < total
              ? `${total - answeredCount} unanswered question(s) will be marked wrong.`
              : "All questions answered. Ready to submit!"}
          </p>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Submit Quiz
          </button>
        </div>
      </main>
    );
  }

  // ---------- SCREEN 3: RESULT AND AUTOMATIC MARKING ----------
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6" aria-live="polite">
      <div className="rounded-3xl border border-indigo-200 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          Quiz Submitted · Result Saved
        </span>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
          Your Quiz Result
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {result.subjectName} · {result.date}
        </p>

        <div className="mt-6 rounded-2xl bg-indigo-50 p-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Final score
          </p>
          <p className="mt-1 text-5xl font-extrabold text-indigo-700">
            {result.percentage}%
          </p>
          <p className="mt-3 text-sm font-semibold text-indigo-900">
            {getPerformanceMessage(result.percentage)}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">{result.total}</p>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Total questions
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
            <p className="text-2xl font-bold text-emerald-700">
              {result.correct}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-800">
              Correct answers
            </p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-center">
            <p className="text-2xl font-bold text-rose-700">{result.wrong}</p>
            <p className="mt-1 text-xs font-medium text-rose-800">
              Wrong answers
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-600">
          Marking: ({result.correct} ÷ {result.total}) × 100 ={" "}
          <strong>{result.percentage}%</strong>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleNewQuiz}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Try Another Quiz
          </button>
          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            View Dashboard →
          </Link>
        </div>
      </div>

      <h2 className="mt-8 text-lg font-bold text-slate-900">
        Review Your Answers
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Answers are now locked. Green shows the correct answer.
      </p>

      <div className="mt-5 space-y-5">
        {activeQuestions.map((question, index) => (
          <QuizQuestion
            key={question.id}
            question={question}
            number={index + 1}
            total={total}
            selectedAnswer={answers[question.id]}
            onSelect={() => {}}
            submitted={true}
            correctAnswer={question.correctAnswer}
          />
        ))}
      </div>
    </main>
  );
}
