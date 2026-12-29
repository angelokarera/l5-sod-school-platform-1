# Screenshots and "How I Did It" Notes

*By Nkusi karera Ange, L5SOD A.*

All images in this folder are **real screenshots captured with headless Google Chrome from the running app at `http://localhost:3000`** on 26 December 2026. The demo data you see (name "Nkusi karera Ange", email `ange@school.rw`, a 75% quiz result and a saved topic) was created by actually registering, logging in, marking a topic and submitting a quiz during the capture — nothing was drawn or edited into the pictures.

- `app/` — the **12 main application views**
- `extra/` — extra evidence (empty dashboard, quiz setup, mobile phone views, friendly 404, JSON API)
- `code/` — real screenshots of 10 important code files, with line numbers

---

## The 12 main app views — how I did each one

### 1. `app/01-home.png` — Homepage (`/`)
**How I did it:** I built `app/page.jsx` with a hero section that explains the platform in plain English, plus cards linking to the three subjects, Practice and Quiz. I reused my `SubjectCard` component so the homepage and the Subjects page show the same card design. I used Tailwind classes like `mx-auto max-w-6xl`, `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for layout.

### 2. `app/02-register.png` — Registration form (`/register`)
**How I did it:** I made a `"use client"` page with `useState` for `fullName`, `email`, `password` and `confirmPassword` (controlled inputs). On submit I check that all fields are filled, the email looks valid, the password is at least 6 characters, the passwords match and the email is not already registered. Then `registerUser()` in `lib/auth.js` saves the account into `localStorage` under `smartSchoolUsers`. **Security note:** this is a demo-only login, so I never use a real password here.

### 3. `app/03-login.png` — Login form (`/login`)
**How I did it:** I created controlled email/password inputs. On submit I call `findUserForLogin(email, password)` from `lib/auth.js`, then `logInUser(user)`. If the email or password is wrong I show a clear error message; if it matches a saved user, `logInUser()` saves `smartSchoolCurrentUser` and dispatches the `smartSchoolAuthChanged` event so the Navbar updates immediately, and then I call `router.push("/dashboard")`.

### 4. `app/04-dashboard.png` — Dashboard with saved progress (`/dashboard`)
**How I did it:** I read the logged-in user, `smartSchoolResults` and `smartSchoolProgress` inside `useEffect` using the helpers in `lib/progress.js`. I show: welcome message and email, number of completed quizzes, latest score (**75%**), overall progress with my reusable `ProgressBar`, a **Continue Learning** box with the last saved topic ("Algebra Basics"), subjects being studied, and the saved quiz result ("3 of 4 correct · 1 wrong"). I also added a Logout button that calls `logOutUser()` and returns home.

### 5. `app/05-subjects.png` — Subjects list with search and filter (`/subjects`)
**How I did it:** `app/subjects/page.js` is a Server Component that renders my `"use client"` component `SubjectsExplorer`. That component holds the `search` and `subjectFilter` state, combines both checks with `&&`, and renders `SubjectCard` with a `key={subject.id}`. My reusable `SearchFilter` component provides the search box, subject dropdown, result count and "Clear filters" button.

### 6. `app/06-subjects-search.png` — Search result ("Algebra")
**How I did it:** I made the search look through the subject name, description **and** every topic title and summary. Typing "Algebra" finds Mathematics because "Algebra Basics" is a topic there. Combining "Algebra" with the Science filter gives 0 cards and my friendly "No subjects or topics found" empty state — I tested both cases in `docs/TESTING.md` (T17 and T18).

### 7. `app/07-subject-mathematics.png` — Mathematics notes (`/subjects/mathematics`)
**How I did it:** This is my dynamic route `app/subjects/[id]/page.js`. I use `await params` to read `id`, `getSubjectById(id)` to find the subject, and `notFound()` for unknown ids. I map over `subject.topics` to show three topics with a summary, key points, an example, and my `ContinueLearningButton`. Clicking "Mark topic as studied" saved "Algebra Basics" into `smartSchoolProgress.lastTopic`, which is why it appears in the Dashboard screenshot.

### 8. `app/08-subject-english.png` — English notes (`/subjects/english`)
**How I did it:** Same dynamic page, different `id` from the URL. This proves one component serves all three subjects instead of writing three separate pages. English shows Parts of Speech, Tenses and Verb Agreement, and Sentences and Reported Speech with key points and examples.

### 9. `app/09-subject-science.png` — Science notes (`/subjects/science`)
**How I did it:** Again the same `app/subjects/[id]/page.js`, now with `id = "science"`. It shows Plants and Photosynthesis, The Human Body, and Energy, Water and Forces. I also wrote `generateStaticParams()` so Next.js knows the three valid ids at build time.

### 10. `app/10-practice.png` — Practice with filter, search and checked answer (`/practice`)
**How I did it:** `components/PracticeClient.jsx` filters the 36 questions by `matchesSubject && matchesDifficulty && matchesSearch`. In this screenshot I chose Mathematics, Hard, and searched "triangle", leaving 1 question. I clicked **B 70°** and then **Check answer**, so my reusable `QuizQuestion` shows the selected option, "✓ Correct!" and the explanation "Angles in a triangle add to 180°: 180 − 50 − 60 = 70°." Because `useSearchParams()` is used, I wrapped the client component in `<Suspense>` in `app/practice/page.js`.

### 11. `app/11-quiz-in-progress.png` — Interactive quiz (`/quiz`)
**How I did it:** `components/QuizClient.jsx` has three screens: setup, quiz in progress, and result. Here I chose Mathematics + Easy and started a 4-question quiz (because only 4 easy Mathematics questions exist). I selected answer C for question 1 — you can still change answers before submitting. My `ProgressBar` shows how many questions are answered, and `QuizQuestion` disables options once `submitted` is `true`.

### 12. `app/12-quiz-result.png` — Automatic marking and saved result
**How I did it:** I clicked **Submit Quiz**. In `handleSubmit()` I counted correct answers with `activeQuestions.filter(q => answers[q.id] === q.correctAnswer).length` and calculated `Math.round((correct / total) * 100)` — exactly `(3 ÷ 4) × 100 = 75%`. The result shows 75%, 3 correct, 1 wrong, a performance message, locked answer review with explanations, and I saved the result with `saveQuizResult()` in `lib/progress.js`.

---

## Extra views (`extra/`)

| File | What it proves |
|---|---|
| `01-dashboard-new.png` | Dashboard empty states for a newly logged-in student with 0 quizzes and no saved topic |
| `02-quiz-setup.png` | Quiz setup screen with subject, difficulty and length dropdowns |
| `03-mobile-home.png` | Homepage at real phone width 375px — no horizontal scrolling, ☰ menu button |
| `04-mobile-menu.png` | Open mobile menu showing all 6 navigation links |
| `05-not-found.png` | Friendly 404 page from `app/not-found.js` for `/subjects/does-not-exist` |
| `06-api-subjects.png` | Optional JSON Route Handler at `/api/subjects` returning `count: 3` |

## Code screenshots (`code/`)

These were captured by loading each real source file in Chrome with line numbers — no code was typed or changed for the pictures.

| File | What you can see in it |
|---|---|
| `01-app-page-js.png` | Full `app/page.jsx` homepage using props and Tailwind |
| `02-components-navbar-jsx.png` | `components/Navbar.jsx` — `"use client"`, `useState`, `useEffect`, logout and mobile menu |
| `03-components-quizquestion-jsx.png` | Reusable `QuizQuestion` with `aria-pressed`, disabled options and explanation |
| `04-components-searchfilter-jsx.png` | Reusable search box + subject/difficulty filters |
| `05-components-practiceclient-jsx.png` | Combined search + filter logic and "Check answer" |
| `06-components-quizclient-jsx.png` | Quiz setup, answer selection, `(correct / total) × 100` marking and saving |
| `07-app-dashboard-page-js.png` | Dashboard reading `localStorage` with `useEffect` and conditional rendering |
| `08-lib-auth-js.png` | Demo registration, login, logout and auth-change event |
| `09-lib-progress-js.png` | Saving quiz results and last studied topic |
| `10-app-subjects-id-page-js.png` | Dynamic route with `await params`, `generateStaticParams()`, `notFound()` and `<Suspense>` |
