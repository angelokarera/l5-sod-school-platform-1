# Technical Report (Appendix B)

## Smart School Learning and National Examination Revision Platform

**Student:** NKUSI KARERA ANGE · **Class:** L5 SODA  
**Assignment:** L5 SOD Vacation Assignment — Smart School Learning and National Examination Revision Platform  
**Repository:** https://github.com/angelokarera/l5-sod-school-platform.git  
**Completion date:** 26 December 2026

---

## 1. Introduction

Students preparing for national examinations often have to move between textbooks, loose question papers and notebooks to revise. It is easy to lose track of which topics have been studied and which questions were answered wrongly. The **Smart School Learning and National Examination Revision Platform** brings short learning notes, exam-style multiple-choice questions, an interactive quiz and a progress dashboard into one responsive web application.

The application was developed from an existing Next.js starter in plain JavaScript, with React functional components for the user interface, Next.js App Router for page routing, and Tailwind CSS for all styling. This report explains the design decisions, the implementation of each requirement, the real testing carried out and the security limits of the demo authentication system. The code and documentation were written in simple English so that the student can explain every part of the work.

## 2. Objectives and Scope

The project set out to meet eleven functional requirements plus the React and Next.js learning objectives of the assignment:

1. A clear homepage explaining the purpose of the platform.
2. A responsive navigation bar with six working links: Home, Subjects, Practice, Quiz, Dashboard and Login.
3. Demo registration, login and logout with input validation and persistent current-user state.
4. Three school subjects (Mathematics, English, Science), each with at least three learning topics containing notes, key points and an example.
5. At least two subjects with 10 or more multiple-choice questions each — implemented with **36 questions, 12 per subject**.
6. Search and filtering of questions by subject and difficulty, with explanations after checking an answer.
7. An interactive quiz where answers can be changed before submission and are locked after submission.
8. Automatic marking using `Score = (Correct Answers ÷ Total Questions) × 100`, showing total, correct, wrong, percentage and a performance message.
9. Saving users, quiz results and learning progress in browser `localStorage` so data survives a refresh.
10. A dashboard showing student information, quiz counts, latest score, overall progress bar, studied subjects, saved results and "Continue Learning" from the last saved topic.
11. Tailwind CSS styling that works on desktop, tablet and phone widths without horizontal scrolling.

The scope is a **front-end demonstration application**. It uses local JavaScript data files and browser `localStorage` instead of a database or remote server, which makes it simple to run, test and explain.

## 3. Technology Stack and Tools

| Component | Choice | Reason |
|---|---|---|
| Framework | Next.js 16.5.3 (App Router) | Folder-based routes, shared layouts, Server and Client Components, `loading.js`, `error.js` and Route Handlers |
| UI library | React 19.3.1 | Functional components, hooks, props, events and conditional rendering |
| Language | Plain JavaScript (`.js` and `.jsx`) | Assignment requirement; no TypeScript in the code written |
| Styling | Tailwind CSS 4.3.3 | All styling through utility classes; `app/globals.css` contains only `@import "tailwindcss";` |
| Persistence | Browser `localStorage` | No server or database needed; results remain after refresh |
| Quality checks | `npm run build`, `npm run lint` | Production build verification and ESLint checks |

No extra UI, state-management, chart or authentication packages were added. Existing `.jsx` starter filenames were kept and new files were created as `.js`; both are plain JavaScript and behave identically in Next.js.

## 4. Methodology and Development Process

The work followed a staged, test-as-you-go process rather than writing everything at once:

- **Stage 1 (Foundation):** audited the starter, created `data/subjects.js`, `data/questions.js` and `data/navigation.js`, converted the starter components to props-driven reusable components, and built the homepage.
- **Stage 2 (React hooks and demo auth):** built `lib/storage.js`, `lib/auth.js`, registration and login forms, and made the Navbar auth-aware.
- **Stage 3 (Next.js App Router):** added the subjects list, dynamic subject detail route, loading skeleton, error boundary, 404 page and optional JSON route handler, plus a concepts guide.
- **Stage 4 (Remaining features):** added search/filter, practice checking, interactive quiz with automatic marking, progress saving and the full dashboard.
- **Stage 5 (Responsive polish):** measured real rendered pages at desktop, tablet and phone widths and fixed small tap targets and the tablet navbar breakpoint.
- **Stage 6 (Verification):** ran a 21-item automated browser test suite, fixed the console error it found, and re-ran until 21/21 passed.
- **Stage 7 (Evidence):** captured real browser screenshots of 12 app views, extras and 10 code files with first-person notes.
- **Stage 8 (Documentation):** wrote the README, weekly progress reports and this technical report.

After every stage, `npm run build`, `npm run lint` and real browser checks were run before moving on. Commits and pushes were intentionally deferred until explicit handover approval.

## 5. System Design

### 5.1 Architecture

The application separates **presentation**, **data**, **demo authentication** and **progress storage**:

```text
                    Browser (http://localhost:3000)
  ┌─────────────────────────────────────────────────────────────┐
  │ app/layout.jsx  →  <Navbar /> + {children} + footer         │
  │                                                             │
  │ Pages (app/**/page.js)      Reusable Components             │
  │  / , /subjects,             Navbar, SubjectCard,            │
  │  /subjects/[id],            QuizQuestion, ProgressBar,      │
  │  /practice, /quiz,          SearchFilter, SubjectsExplorer,  │
  │  /dashboard, /login,        PracticeClient, QuizClient,     │
  │  /register                  ContinueLearningButton          │
  │                                                             │
  │ Data (data/*.js)            Helpers (lib/*.js)              │
  │  subjects.js (3×3 topics)    storage.js → localStorage      │
  │  questions.js (36 MCQs)      auth.js → users/current user   │
  │  navigation.js (6 links)     progress.js → results/progress │
  └─────────────────────────────────────────────────────────────┘
                 Optional Route Handler: /api/subjects (JSON)
```

**Server Components** (`app/page.jsx`, `app/subjects/page.js`, `app/subjects/[id]/page.js`) read local data and send ready HTML; they do not use hooks. **Client Components** marked with `"use client"` (`Navbar.jsx`, forms, dashboard, practice, quiz, `error.js`) handle state, events and `localStorage`. Plain data is passed from Server Components as props (for example `navLinks` from `layout.jsx` to `Navbar.jsx`), keeping client JavaScript limited to interactive areas.

### 5.2 Routing Map

| URL | File | Type | Purpose |
|---|---|---|---|
| `/` | `app/page.jsx` | Server | Homepage and quick links |
| `/subjects` | `app/subjects/page.js` | Server + client explorer | Subjects list with search and subject filter |
| `/subjects/[id]` | `app/subjects/[id]/page.js` | Server (dynamic) | Notes for `mathematics`, `english` or `science` |
| `/practice` | `app/practice/page.js` | Client (`<Suspense>`) | Searchable, filterable question bank |
| `/quiz` | `app/quiz/page.js` | Client (`<Suspense>`) | Quiz setup, answering and automatic marking |
| `/dashboard` | `app/dashboard/page.js` | Client | Student info, progress and saved results |
| `/login`, `/register` | `app/login/page.js`, `app/register/page.js` | Client | Demo authentication |
| `/api/subjects` | `app/api/subjects/route.js` | Route Handler | Optional JSON summary of subjects |
| Any failed route | `app/error.js`, `app/not-found.js` | Client / Server | Friendly error recovery and 404 |

### 5.3 Data Structures

Each subject contains three topics, and each question stores its correct answer and an explanation:

```js
// data/subjects.js (simplified)
{
  id: "mathematics",
  name: "Mathematics",
  icon: "📐",
  description: "Numbers, algebra and geometry for examination practice.",
  topics: [
    { id: "math-topic-1", title: "Algebra Basics", summary: "...",
      keyPoints: ["...", "..."], example: "..." }
  ]
}

// data/questions.js (simplified)
{
  id: "math-10",
  subjectId: "mathematics",
  difficulty: "hard",
  question: "Two angles of a triangle are 50° and 60°. What is the third angle?",
  options: [{ id: "a", text: "60°" }, { id: "b", text: "70°" }, ...],
  correctAnswer: "b",
  explanation: "Angles in a triangle add to 180°: 180 − 50 − 60 = 70°."
}
```

Stable string IDs (`math-10`, `eng-topic-2`) are used as React `key` values and to match answers to correct answers. `lib/storage.js` defines four keys in `localStorage`: `smartSchoolUsers`, `smartSchoolCurrentUser`, `smartSchoolResults` and `smartSchoolProgress`. All reads and writes check `typeof window !== "undefined"` so Server Components never break.

### 5.4 State Management and Persistence

React `useState` holds local interactive state (form fields, search text, selected filters, answers, mobile menu open/closed). `useEffect` reads saved browser data after the first render, using a `setTimeout(..., 0)` so server-rendered HTML and the first client render match. Login and logout dispatch `smartSchoolAuthChanged`, and both `Navbar.jsx` and `app/dashboard/page.js` listen for it so the UI updates immediately across components.

## 6. Implementation of Key Features

### 6.1 Reusable Props-Driven Components

`SubjectCard`, `QuizQuestion`, `ProgressBar` and `SearchFilter` receive their data through props. For example, `QuizQuestion` is reused by both Practice and Quiz:

```jsx
<QuizQuestion
  question={question}
  number={index + 1}
  total={total}
  selectedAnswer={answers[question.id]}
  onSelect={(optionId) => handleSelect(question.id, optionId)}
  submitted={submitted}
  correctAnswer={question.correctAnswer}
/>
```

Each option is a `<button>` with `aria-pressed={selectedAnswer === option.id}` and `disabled={submitted}`, so answers are clearly selected and are locked once a quiz is submitted. When `submitted` is true, the correct option is highlighted green and the explanation is shown.

### 6.2 Controlled Forms and Validation

Registration and login use controlled inputs (`value` + `onChange`). Registration checks for empty fields, a simple email pattern, matching passwords and duplicate emails before calling `registerUser()`. Login compares the email and password with the saved user array and shows a clear error message on failure.

### 6.3 Combined Search and Filtering

Both the Subjects explorer and Practice page use the same rule: every item must pass **all** active conditions.

```js
const matchesSubject = subjectFilter === "all" || question.subjectId === subjectFilter;
const matchesDifficulty = difficultyFilter === "all" || question.difficulty === difficultyFilter;
const matchesSearch = term === "" || textToSearch.includes(term);
return matchesSubject && matchesDifficulty && matchesSearch;
```

A helpful empty state with a "Clear filters" button is rendered when no items pass. Practice search looks at the question text, subject name and all option texts; Subjects search also looks at topic titles and summaries.

### 6.4 Automatic Marking

`components/QuizClient.jsx` implements the required formula directly:

```js
const total = activeQuestions.length;
const correct = activeQuestions.filter(
  (question) => answers[question.id] === question.correctAnswer
).length;
const wrong = total - correct;
const percentage = Math.round((correct / total) * 100);
```

On submission, `handleSubmit()` calls `saveQuizResult()` once, sets `submitted = true` (locking all options), and displays the final score, breakdown, formula line, performance message and locked answer review. For a test quiz of 4 easy Mathematics questions with 3 correct answers, the app displays **75%** and `(3 ÷ 4) × 100 = 75%`.

### 6.5 Progress, Dashboard and Continue Learning

`lib/progress.js` saves each result into `smartSchoolResults` (newest first), records studied subjects in `smartSchoolProgress.studiedSubjects`, and stores `lastTopic` when the student clicks **Mark topic as studied** on any topic. The dashboard computes `completedQuizzes`, `latestScore` and `overallProgress` (the average of saved percentages), displays a `ProgressBar`, lists studied subjects and saved results, and offers a direct **Continue here →** link to the last saved subject. Because all of this is written to `localStorage`, refreshing the page preserves the student's work.

## 7. Testing and Evaluation

Testing was carried out with `npm run build`, `npm run lint` and a real headless Google Chrome browser connected through the Chrome DevTools Protocol. Every row of the 21-item checklist in `docs/TESTING.md` records the exact action and observed result. Summary by area:

| Area | Items | Result |
|---|---|---|
| Homepage and 6-link navigation | T1, T2 | ✅ All 6 links return HTTP 200 and navigate correctly |
| Registration, login and logout | T3–T7 | ✅ Valid and 4 invalid registration cases, wrong password, login redirect, immediate logout |
| Dashboard and persistence | T8, T15, T16 | ✅ Counts, 75% latest score, 75% progress bar, studied subjects, saved result, refresh persistence |
| Dynamic subject routes and learning topics | T9, T10 | ✅ 3 subjects × 3 topics with notes, key points, examples and back links |
| Practice question bank | T11 | ✅ 12 + 12 + 12 = 36 MCQs with options A–D |
| Quiz answering, submission and marking | T12–T14 | ✅ Answer change before submit, locked options after submit, `(3 ÷ 4) × 100 = 75%` |
| Search and combined filters | T17, T18 | ✅ Topic/question search, subject + difficulty combinations, empty-state message |
| Loading/error/404 interfaces | T19 | ✅ Skeleton (`aria-busy`), deliberate error caught, `reset()` recovered |
| Mobile responsiveness | T20 | ✅ 375px: no horizontal scroll, ☰ menu with 6 links |
| Build, lint and console | T21 | ✅ 15 routes built, 0 lint errors, 0 console errors |

**Result: 21 / 21 PASSED.** In addition, 8 pages were checked at 1280px (desktop), 768px (tablet) and 375px (mobile) — 24 responsive checks with no horizontal overflow, 60px one-row desktop navbar, ☰ menu on tablet/phone, and 40–42px minimum tap targets on small screens.

**Bug found by testing and fixed:** the first full run of T21 exposed Next.js 16 console errors on `/subjects/[id]` because `params` was awaited outside a `<Suspense>` boundary while `cacheComponents` is enabled. Splitting the page into a default wrapper with `<Suspense fallback={...}>` around an async `SubjectDetails` component removed all console errors; the full test suite was then re-run.

## 8. Security and Ethical Considerations

> **Demo-only authentication:** passwords are stored as plain text in browser `localStorage`. This is suitable only for a classroom demonstration. **No real password or sensitive personal information should be entered.** A production system requires a server, hashed passwords (for example bcrypt), HTTPS and secure sessions or tokens.

Other ethical and usability considerations: the student name and email shown in screenshots are demo data created for testing; no personal data leaves the user's browser; the UI uses readable labels, `aria-pressed` on option buttons, `aria-live` on the quiz result and `role="progressbar"` on the progress indicator; and all answer explanations are educational rather than just showing a letter.

## 9. Challenges, Fixes and Lessons Learned

1. **React hook lint rule:** `react-hooks/set-state-in-effect` objected to setting state directly in `useEffect`. Fixed with a `setTimeout(..., 0)` read plus cleanup, which also avoids server/client hydration mismatches.
2. **Navbar staying stale after logout:** fixed by dispatching a `smartSchoolAuthChanged` event in `lib/auth.js` and listening in `Navbar.jsx`.
3. **Next.js 16 `params` and `useSearchParams`:** learned that `params` is a Promise (`await params`), that URL data must be read inside `<Suspense>` when `cacheComponents` is enabled, and that `useSearchParams()` needs a `<Suspense>` boundary on `/practice` and `/quiz`.
4. **Next.js 16 `params` console error:** found through automated testing and fixed with a `<Suspense>` wrapper in `app/subjects/[id]/page.js`.
5. **Mobile tap targets and tablet navbar:** real width measurements showed buttons under 40px and a cramped two-row navbar at 768px; fixed with `min-h-10` and changing the Navbar breakpoint from `md` to `lg`.

The main lesson was that testing in a real browser at real viewport widths finds issues that reading code alone does not.

## 10. Conclusion and Future Work

The platform now meets every functional and learning requirement of the assignment: 11 working features, all React fundamentals and Next.js App Router topics, 36 exam-style questions, 3 subjects of short notes, automatic marking, persistent progress, responsive Tailwind design, 21 passing real tests and a complete set of genuine screenshots and documentation.

In future I would like to add a real database and secure authentication, more subjects and difficulty levels, randomly ordered quiz questions, a countdown timer, per-topic mastery tracking and printable revision summaries. For now, the project is a clean, well-tested front-end demonstration that I can confidently explain line by line.

## 11. References and Appendices

- Project README (11 sections): `README.md`
- Weekly progress reports: `PROGRESS_WEEK1.md`, `PROGRESS_WEEK2.md`
- 21-item testing checklist and real results: `docs/TESTING.md`
- Next.js concepts explained in student voice: `docs/NEXTJS-CONCEPTS.md`
- 12 app views, extra views, code screenshots and "How I did it" notes: `screenshots/README.md`
- Local development server: `http://localhost:3000` (run with `npm run dev`)
- Repository: https://github.com/angelokarera/l5-sod-school-platform.git
