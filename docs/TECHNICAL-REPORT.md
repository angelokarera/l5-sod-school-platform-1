# Technical Report — Smart School Learning and National Examination Revision Platform

## 1. Title page

**Project title:** Smart School Learning and National Examination Revision Platform

**Student name:** NKUSI KARERA ANGE
**Class:** L5SODA
**Index number:** *[write my index number here before submitting]*
**Module:** React Development with Next.js
**School:** World Mission High School
**Date:** 29 December 2026
**GitHub repository:** https://github.com/angelokarera/l5-sod-school-platform-1.git

---

## 2. Introduction

When I revise for my national examinations, my notes, past questions and quiz marks are in different places. Sometimes I forget which topic I already read and which questions I got wrong. I built this platform so that a student can open one website and do everything in one place: read short notes, search examination-style questions, take a quiz that marks itself, and see the results on a dashboard.

My aim was to make a simple, working website that follows everything required in Part A, Part B, Part C and Part D of the assignment. I used React for the small user-interface pieces, Next.js App Router for the pages and routes, Tailwind CSS for styling, and browser `localStorage` to save users, quiz results and progress. I wrote the code in plain JavaScript because I am still learning and I want to be able to explain every line myself.

---

## 3. Research and concepts

Before writing the code, I revised the React and Next.js ideas from the assignment and from the official documentation. I wrote the answers below in my own words.

### 2.1 Part A — React fundamentals

**1. What is the difference between props and state?**
Props are values that a parent component gives to a child component. For example, `app/page.jsx` gives one subject object to `<SubjectCard subject={subject} />`. The child can read the prop but cannot change it. State is data that a component keeps and changes itself while the app is running. I create state with `useState` and change it with the setter function, for example `const [answers, setAnswers] = useState({})` in `components/QuizClient.jsx`.

```jsx
// Parent passes a PROP
<SubjectCard subject={subject} />

// Child reads the PROP
export default function SubjectCard({ subject }) {
  return <h3>{subject.name}</h3>;
}

// STATE is owned inside the component
const [menuOpen, setMenuOpen] = useState(false);
```

**2. Why does React need keys when it renders a list?**
When I use `.map()` to show a list, React needs a unique `key` on every item so it knows which item changed, was added or was removed. I use stable string ids from my data files, such as `key={subject.id}`, `key={question.id}` and `key={topic.id}`. I avoid using the array index as a key because the order can change when I filter the list, and I must never use a key that repeats.

```jsx
{questions.map((question) => (
  <QuizQuestion key={question.id} question={question} />
))}
```

**3. Where will I use `useEffect` in this platform, and why?**
`localStorage` exists only in the browser, not on the server. Next.js renders pages on the server first, so I cannot read `localStorage` during the first render. I use `useEffect` to read saved data *after* the page appears in the browser. I use it in `components/Navbar.jsx` (to show the logged-in user), `app/login/page.js` (to check if someone is already logged in) and `app/dashboard/page.js` (to load results and progress). In my real code I put the read inside `setTimeout(..., 0)` so that the first browser render matches the server HTML and ESLint is happy.

```jsx
useEffect(() => {
  setUser(getCurrentUser());
  setResults(getQuizResults());
}, []);
```

### 2.2 Part B — Next.js concepts

**What Next.js is:** React is a library for building components. Next.js is a React framework built on top of React: it gives me folder-based routing, shared layouts, server rendering, loading and error files, and API routes. I used Next.js 16.5.3 with the App Router.

**Three differences between plain React and Next.js:**

| Plain React | Next.js (my project) |
|---|---|
| I need to install a router such as React Router | A folder + `page.js` inside `app/` becomes a URL automatically |
| Components render in the browser by default | Components are Server Components by default and send ready HTML |
| Loading and error screens are built by hand | `loading.js`, `error.js` and `not-found.js` are built into the App Router |

*Table 1: Three differences between plain React and Next.js.*

**App Router and folder structure:** Every folder inside `app/` can become a route when it has a `page.js` (or `page.jsx`). My own folders are `components/` for reusable interface pieces, `data/` for subjects, questions and navbar links, `lib/` for `localStorage` helpers, and `docs/` for my reports.

**`page.js` and `layout.js`:** `page.js` is the content of one URL. `layout.jsx` wraps all the pages with things that stay the same, like the Navbar and footer. I put `<Navbar brand="Smart School" links={navLinks} />` and `{children}` in `app/layout.jsx`.

**Navigation with `Link`:** I use `next/link` instead of `<a>` tags so pages open quickly without a full reload. The six links are stored once in `data/navigation.js`.

**Dynamic route:** `app/subjects/[id]/page.js` has square brackets, so `[id]` changes with the URL. `/subjects/mathematics` gives `id = "mathematics"`, `/subjects/english` gives `id = "english"`, and `/subjects/science` gives `id = "science"`. In Next.js 15 and 16, `params` is a Promise, so I read it with `await params`. I also use `generateStaticParams()` for the three known ids and `notFound()` for an unknown id.

**Server Components and Client Components:** Server Components run on the server and cannot use `useState`, `useEffect` or `onClick`. My homepage, subjects list, dynamic subject page, 404 page and API route are Server Components. When a file needs hooks, events or `localStorage`, I write `"use client";` as the first line. My Client Components are `Navbar.jsx`, the login/register/dashboard/practice/quiz pages, `error.js`, `SearchFilter.jsx`, `SubjectsExplorer.jsx`, `PracticeClient.jsx`, `QuizClient.jsx` and `ContinueLearningButton.jsx`.

**Loading, error and API routes:** `app/loading.js` shows a loading skeleton, `app/error.js` shows a "Try again" button that calls `reset()`, and `app/api/subjects/route.js` is an optional GET Route Handler that returns my subjects as JSON.

### 2.3 Sources I used

- Assignment document: *L5 SOD Vacation Innovation Challenge*, Section 4 (React and Next.js Project) and Appendix B.
- Official React documentation: `react.dev` (components, props, `useState`, `useEffect`, lists and keys).
- Official Next.js documentation: `nextjs.org/docs/app` (App Router, layouts, Server and Client Components, dynamic routes, `loading.js`, `error.js`, Route Handlers).
- MDN Web Docs: `developer.mozilla.org` (`localStorage`, JavaScript array `filter()` and `map()`).
- My own class notes from L5 SOD React lessons.

---

## 4. Tools and technologies

I kept the project simple and did not install extra libraries.

| Tool | Version | Why I used it |
|---|---|---|
| Next.js (App Router) | 16.5.3 | Folder-based routes, layouts, Server/Client Components, `loading.js`, `error.js` |
| React | 19.3.1 | Function components, props, `useState`, `useEffect`, events |
| Plain JavaScript | `.js` / `.jsx` | Assignment allows JavaScript; easy for me to read and explain |
| Tailwind CSS | 4.3.3 | All styling with small utility classes like `p-6` and `grid-cols-1` |
| Browser `localStorage` | built into the browser | Saves users, quiz results and progress without a database |
| ESLint | via `npm run lint` | Checks my code for React hook and JSX problems |

*Table 2: Tools and technologies used in my project.*

`app/globals.css` contains only `@import "tailwindcss";`. All the real styling is in the markup with Tailwind classes. The `.gitignore` file keeps `node_modules`, `.next` and `.env*` out of GitHub.

---

## 5. Implementation

I built the project step by step and tested after each step.

### Step 1: Data files

I created `data/subjects.js` with 3 subjects (Mathematics, English, Science). Each subject has 3 topics with a short summary, key points and an example. I created `data/questions.js` with 36 multiple-choice questions (12 per subject, split into easy, medium and hard). Every question has an `id`, `subjectId`, `difficulty`, `question`, four `options`, the `correctAnswer` letter and an `explanation`. I wrote a tiny helper so I do not repeat the A–D option objects:

```js
function makeOptions(a, b, c, d) {
  return [
    { id: "a", label: "A", text: a },
    { id: "b", label: "B", text: b },
    { id: "c", label: "C", text: c },
    { id: "d", label: "D", text: d },
  ];
}
```

I created `data/navigation.js` with the six navbar links (Home, Subjects, Practice, Quiz, Dashboard, Login) so I write them only once.

### Step 2: Reusable components and props

I made small components that take props: `SubjectCard` (used on the homepage and Subjects page), `QuizQuestion` (used by Practice and Quiz), `ProgressBar` (used by the dashboard and quiz), `SearchFilter` (used by Subjects and Practice), `Navbar` (in the shared layout) and `ContinueLearningButton` (repeated for each topic). For example, `QuizQuestion` receives the question and tells its parent when a button is clicked:

```jsx
<QuizQuestion
  question={question}
  selectedAnswer={answers[question.id]}
  onSelect={(optionId) => handleSelect(question.id, optionId)}
  submitted={submitted}
  correctAnswer={question.correctAnswer}
  number={index + 1}
  total={total}
/>
```

Inside `QuizQuestion`, I use `.map()` on `question.options`, `aria-pressed` to show the selected option, `disabled={submitted}` to lock answers after submit, and `{submitted && <p>Explanation: ...</p>}` (conditional rendering) to show the explanation.

### Step 3: State, controlled forms and `localStorage` helpers

I made `lib/storage.js` with `readStorage`, `writeStorage` and `removeStorage`. Every function first checks `typeof window === "undefined"` so the server never tries to use `localStorage`.

I made `lib/auth.js` with `registerUser()`, `findUserForLogin()`, `getCurrentUser()`, `logInUser()` and `logOutUser()`. When someone logs in or out, `notifyAuthChange()` fires a `smartSchoolAuthChanged` event so the Navbar updates immediately.

In `app/register/page.js` I keep all four inputs in one `form` state object. One `handleChange` updates the right field using `event.target.name`:

```jsx
function handleChange(event) {
  const { name, value } = event.target;
  setForm({ ...form, [name]: value });
  setError("");
}
```

In `handleSubmit` I call `event.preventDefault()`, then check: empty fields, a simple email pattern, password length of at least 6, matching passwords, and duplicate email. If all checks pass, I call `registerUser()`.

### Step 4: App Router pages and dynamic route

`app/layout.jsx` shows the Navbar and footer on every page. The main pages are `app/page.jsx` (`/`), `app/subjects/page.js` (`/subjects`), `app/subjects/[id]/page.js` (`/subjects/mathematics`, etc.), `app/practice/page.js`, `app/quiz/page.js`, `app/dashboard/page.js`, `app/login/page.js` and `app/register/page.js`.

In the dynamic subject page I read the id like this:

```jsx
const { id } = await paramsPromise;
const subject = getSubjectById(id);
if (!subject) notFound();
```

Because `cacheComponents` is on in Next.js 16, I wrapped the async part in `<Suspense>` with a small "Loading subject notes..." fallback. That removed the console errors I found during testing.

### Step 5: Search, practice and the interactive quiz

In `components/SubjectsExplorer.jsx` and `components/PracticeClient.jsx`, an item is shown only if it passes **all** active checks:

```js
const matchesSubject =
  subjectFilter === "all" || question.subjectId === subjectFilter;
const matchesDifficulty =
  difficultyFilter === "all" || question.difficulty === difficultyFilter;
const matchesSearch = term === "" || textToSearch.includes(term);
return matchesSubject && matchesDifficulty && matchesSearch;
```

In Practice, clicking **Check answer** calls `setChecked(...)` so `QuizQuestion` shows the correct option and explanation. If the student changes the answer, I delete the old check so they can retry.

In `components/QuizClient.jsx` there are three screens: setup (subject, difficulty, number of questions), quiz in progress, and result. `handleSubmit()` compares each chosen option with `question.correctAnswer` and uses the exact assignment formula:

```js
const total = activeQuestions.length;
const correct = activeQuestions.filter(
  (question) => answers[question.id] === question.correctAnswer
).length;
const wrong = total - correct;
const percentage = Math.round((correct / total) * 100);
```

Then it calls `saveQuizResult()` and sets `submitted = true`, which disables all option buttons.

### Step 6: Progress tracking and dashboard

`lib/progress.js` saves every finished quiz to `smartSchoolResults` (newest first) and saves studied subjects and `lastTopic` to `smartSchoolProgress`. On `/subjects/[id]`, clicking **Mark topic as studied** calls `markTopicAsStudied(subjectId, topicTitle)`.

`app/dashboard/page.js` reads the saved data in `useEffect` and shows the student's name and email, number of completed quizzes, latest score, average progress with `ProgressBar`, a **Continue Learning** link to the last saved topic, studied subjects, and the list of saved results.

### Step 7: Responsive layout

I used Tailwind grid classes like `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` and changed the Navbar to collapse at `lg` so tablet screens use the mobile menu. I added `min-h-10` to small buttons so they are easy to tap on a phone.

---

## 6. Results and testing

### 5.1 The eleven required features

| No. | Feature | Where it is | My test result |
|---|---|---|---|
| 1 | Homepage | `app/page.jsx` | Opens at `/` with a clear heading and start buttons — PASSED |
| 2 | Navigation bar | `components/Navbar.jsx` | All 6 links open the right pages — PASSED |
| 3 | Login and registration | `app/login/page.js`, `app/register/page.js` | Empty/invalid input shows messages; new user saved in `localStorage` — PASSED |
| 4 | Dashboard | `app/dashboard/page.js` | Shows saved user, results and progress — PASSED |
| 5 | Subjects and materials | `data/subjects.js`, `app/subjects/[id]/page.js` | 3 subjects × 3 topics on dynamic routes — PASSED |
| 6 | Practice questions | `data/questions.js`, `components/PracticeClient.jsx` | 12 + 12 + 12 = 36 questions — PASSED |
| 7 | Interactive quiz | `components/QuizClient.jsx` | Options selectable, Submit ends and locks quiz — PASSED |
| 8 | Automatic marking | `components/QuizClient.jsx` | 3 correct out of 4 gave `(3 ÷ 4) × 100 = 75%` — PASSED |
| 9 | Progress tracking | `lib/progress.js`, `app/dashboard/page.js` | Results saved in `localStorage` and shown after refresh — PASSED |
| 10 | Search and filtering | `components/SearchFilter.jsx` | Search + subject + difficulty work together — PASSED |
| 11 | Responsive design | Tailwind classes | No horizontal scrolling at 375 px, 768 px or 1280 px — PASSED |

*Table 3: The eleven required features and my test results.*

I followed the 21 checks in `docs/TESTING.md` and all 21 passed. I also checked 8 pages at 1280 px, 768 px and 375 px (24 checks) with no horizontal scrolling. I ran `npm run lint` (0 errors) and `npm run build` (15 routes built), and I opened every route on my local server: all pages returned HTTP 200, `/api/subjects` returned JSON for 3 subjects, and `/subjects/does-not-exist` returned the friendly 404 page with HTTP 404.

### 5.2 Screenshots with explanations

All screenshots in `screenshots/` are real pictures of my running app. `screenshots/README.md` explains how I made each one.

*Figure 1: `screenshots/app/01-home.png` — my homepage showing the title, quick numbers and subject cards.*
*Figure 2: `screenshots/app/02-register.png` — my registration form with the demo-only warning.*
*Figure 3: `screenshots/app/03-login.png` — my login form.*
*Figure 4: `screenshots/app/04-dashboard.png` — my dashboard with 75% latest score, progress bar and saved result.*
*Figure 5: `screenshots/app/05-subjects.png` — the subjects list with search and subject filter.*
*Figure 6: `screenshots/app/06-subjects-search.png` — searching "Algebra" shows Mathematics.*
*Figure 7: `screenshots/app/07-subject-mathematics.png` — Mathematics notes from the dynamic route `/subjects/mathematics`.*
*Figure 8: `screenshots/app/10-practice.png` — a filtered Practice question after clicking Check answer, showing the explanation.*
*Figure 9: `screenshots/app/11-quiz-in-progress.png` — a quiz in progress with selectable options and answer progress bar.*
*Figure 10: `screenshots/app/12-quiz-result.png` — automatic marking showing 75%, 3 correct, 1 wrong and the formula `(3 ÷ 4) × 100 = 75%`.*
*Figure 11: `screenshots/extra/03-mobile-home.png` — the homepage at phone width (375 px) with the Menu button.*
*Figure 12: `screenshots/extra/04-mobile-menu.png` — the open mobile menu with all 6 links.*

---

## 7. Challenges and solutions

1. **ESLint rule `react-hooks/set-state-in-effect` and hydration:** At first I called `setState` directly inside `useEffect` to read `localStorage`, and ESLint complained. I moved the read into `setTimeout(..., 0)` with a cleanup `clearTimeout`. This waits for the first render so the server HTML and browser HTML match, and the lint error disappeared.
2. **Navbar did not update after login or logout:** The Navbar kept showing old information until I refreshed the page. I added `notifyAuthChange()` in `lib/auth.js`, which dispatches a `smartSchoolAuthChanged` event. Both `Navbar.jsx` and `app/dashboard/page.js` listen for that event and reload the current user.
3. **Next.js 16 `params` is a Promise:** `params.id` did not work because `params` is now a Promise. I changed it to `const { id } = await params;`.
4. **Console error on `/subjects/[id]`:** During browser testing I saw a Next.js 16 error because I awaited `params` outside a `<Suspense>` boundary while `cacheComponents` is enabled. I split the page into a small default wrapper with `<Suspense fallback={...}>` around an async `SubjectDetails` component. After that the full test suite passed with 0 console errors.
5. **Small buttons and crowded tablet navbar:** Real width checks showed small tap targets and a cramped two-row navbar at 768 px. I changed the Navbar breakpoint from `md` to `lg` and added `min-h-10` to smaller buttons.

---

## 8. Limitations and improvements

My platform works well for a school demo, but it has some limits that I can explain honestly:

- **Passwords are stored as plain text in `localStorage`.** This is not safe for a real website, so I tell users to use demo details only. A real app would need a server, hashed passwords and secure sessions.
- **Results and progress are shared in one browser.** `smartSchoolResults` and `smartSchoolProgress` are not separated for each user account, so two people using the same browser see the same results.
- **Questions always come in the same order** and there is no timer or mark-per-topic breakdown.
- **Only 3 subjects and 36 questions** are included, stored in local JavaScript files instead of a database.

Later I would like to add a real database, safe login with hashed passwords, random question order, a countdown timer and more subjects. I kept these as future work so I do not break the eleven required features that already work.

---

## 9. Conclusion

Building this platform helped me understand how React and Next.js work together. I can now explain props, state, hooks, controlled forms, reusable components, Server and Client Components, App Router folders, dynamic routes, automatic marking and `localStorage`. Testing in a real browser at real screen widths taught me that reading code is not enough — I found real console errors and layout issues and fixed them. This project also keeps my national examination revision active because the questions and notes are the kind of material I need to study. I am ready to demonstrate every page and make a small change on request.

---

## 10. AI Use Log

I used AI learning tools (ChatGPT) as allowed by Rule 6 to help me understand ideas and fix bugs, and I checked every suggestion in the real project before using it.

| What I used the tool for | What I learned | How I wrote my own version |
|---|---|---|
| Understanding `useEffect` and why `localStorage` breaks on the server | Server rendering happens before the browser exists; reads must happen after render | Wrote `lib/storage.js` with `typeof window === "undefined"` checks and `setTimeout(..., 0)` in my components |
| Fixing an ESLint `set-state-in-effect` warning and stale Navbar after logout | Hooks have strict rules, and separate components need a way to hear about login changes | Added the cleanup timer and the `smartSchoolAuthChanged` event in `lib/auth.js` |
| Understanding Next.js 16 `params` and `<Suspense>` console errors | `params` is a Promise, and URL data inside `cacheComponents` needs a Suspense boundary | Wrapped my async `SubjectDetails` function in `<Suspense>` inside `app/subjects/[id]/page.js` |
| Structuring the quiz marking and score formula | Compare each answer with `correctAnswer`, then calculate `(correct / total) × 100` | Wrote `handleSubmit()` in `components/QuizClient.jsx` and `saveQuizResult()` in `lib/progress.js` |
| Passing props between components | Parent owns state, child receives data and calls back with `onSelect` | Made `SubjectCard`, `QuizQuestion`, `ProgressBar`, `SearchFilter` and my forms with clear prop names |

*Table 4: My honest log of how I used AI learning tools.*

---

## 11. Honesty declaration

| Declaration | I agree |
|---|---|
| I declare that this project is my own work, as allowed by Rule 6, and I documented this use honestly. | I agree |
| The GitHub history reflects my real work over the two weeks. | I agree |
| I did not copy from a classmate, a website or a tutorial without understanding it and writing my own implementation. | I agree |
| I used no real cryptocurrency, made no financial transaction and used fictional student information only. | I agree |

**Student name:** NKUSI KARERA ANGE  **Signature:** ________________  **Date:** ____________
