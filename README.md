# Smart School Learning and National Examination Revision Platform

This is my Level 5 Software Development (L5SODA) vacation assignment. I built it to help students revise for national exams in one place.

## What the project does

Studying for national exams is hard when your notes, past questions, and quiz scores are all in different places. I made this platform so students can:

- read short revision notes for different subjects
- search and filter exam-style questions
- practise questions one by one and read the explanation
- take a quiz that marks itself automatically
- create a demo account and see their progress on a dashboard

I am still learning React and Next.js so I kept things simple and organised the code into small folders with short comments.

## My project goals

1. Build a homepage that explains the platform and links to the main pages.
2. Make a navigation bar with six links: Home, Subjects, Practice, Quiz, Dashboard, and Login.
3. Let students register, log in, and log out using a demo account stored in `localStorage`.
4. Add subjects with at least three revision topics each (notes, key points, and examples).
5. Add at least two subjects with 10 or more questions. I ended up with 3 subjects and 36 questions (12 each).
6. Make a search box and filters that work together and show a message when nothing matches.
7. Build a quiz where students can change answers before submitting, then lock answers after submitting, and calculate the score with: `Score = (Correct / Total) × 100`
8. Save users, quiz results, and the last studied topic in `localStorage` so they stay after a page refresh.
9. Show student details, quiz history, latest score, a progress bar, studied subjects, and saved results on the dashboard.
10. Use Tailwind CSS so the site works on desktop, tablet, and phone without horizontal scrolling.

## Features

- **Homepage** — overview of the platform, quick stats, subject cards, and a how-to-use section (`app/page.jsx`)
- **Navbar** — 6 links, shows the logged-in student's name and a Logout button, collapses to a Menu button on small screens (`components/Navbar.jsx`)
- **Register & Login** — forms with validation for required fields, email format, password length, password match, and duplicate email (`app/register/page.js`, `app/login/page.js`, `lib/auth.js`)
- **Dashboard** — welcome message, email, completed quizzes, latest score, progress bar, Continue Learning link, studied subjects, saved results (`app/dashboard/page.js`)
- **Subjects & Notes** — 3 subjects with 3 topics each, key points, examples, and a "Mark topic as studied" button (`data/subjects.js`, `app/subjects/[id]/page.js`)
- **Practice Questions** — 36 questions with a Check answer button and explanation (`data/questions.js`, `components/PracticeClient.jsx`)
- **Quiz** — setup screen, answer selection, locked answers after submit, automatic marking with score and feedback (`components/QuizClient.jsx`)
- **Search & Filters** — search + subject filter on Subjects page; search + subject + difficulty on Practice page
- **Progress Tracking** — quiz results and last studied topic saved in `localStorage` (`lib/storage.js`, `lib/progress.js`)

I also used these Next.js App Router features:
- `app/loading.js` — loading skeleton while a page loads
- `app/error.js` — friendly error page with a Try again button
- `app/not-found.js` — 404 page for unknown URLs
- `app/api/subjects/route.js` — a simple GET route that returns subjects as JSON

### Subjects

- **Mathematics** — Numbers and Operations, Algebra Basics, Geometry and Shapes (12 questions)
- **English** — Parts of Speech, Tenses and Verb Agreement, Sentences and Reported Speech (12 questions)
- **Science** — Plants and Photosynthesis, The Human Body, Energy, Water and Forces (12 questions)

## Technologies

- **Next.js** with the App Router for routing, layouts, dynamic routes, and server/client components
- **React** for components, props, `useState`, `useEffect`, and event handling
- **Plain JavaScript** — all my own code is `.js` and `.jsx` files
- **Tailwind CSS** for all styling
- **Browser `localStorage`** for storing accounts, quiz results, and progress
- **ESLint** to check for code problems

## Folder structure

```
l5-sod-school-platform/
  app/
    layout.jsx
    page.jsx
    globals.css
    loading.js
    error.js
    not-found.js
    register/page.js
    login/page.js
    dashboard/page.js
    subjects/page.js
    subjects/[id]/page.js
    practice/page.js
    quiz/page.js
    api/subjects/route.js
  components/
    Navbar.jsx
    SubjectCard.jsx
    QuizQuestion.jsx
    ProgressBar.jsx
    SearchFilter.jsx
    SubjectsExplorer.jsx
    PracticeClient.jsx
    QuizClient.jsx
    ContinueLearningButton.jsx
  data/
    navigation.js
    subjects.js
    questions.js
  lib/
    storage.js
    auth.js
    progress.js
  docs/
    NEXTJS-CONCEPTS.md
    TESTING.md
    TECHNICAL-REPORT.md
  screenshots/
  public/
  PROGRESS_WEEK1.md
  PROGRESS_WEEK2.md
  README.md
  package.json
```

## How to run it

You need Node.js version 20 or newer.

```bash
git clone https://github.com/angelokarera/l5-sod-school-platform-1.git
cd l5-sod-school-platform
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

Other commands:

```bash
npm run build   # build for production
npm run lint    # check code with ESLint
npm run start   # run the production build
```

### Quick demo

1. Open **Home** to see the overview.
2. Go to **Register** and create a demo account (don't use a real password).
3. **Login** and open the **Dashboard**.
4. Go to **Subjects**, search or filter, open a subject, and click **Mark topic as studied**.
5. Go to **Practice**, filter questions, pick an answer, and click **Check answer**.
6. Go to **Quiz**, answer the questions, and click **Submit Quiz** to see your score.
7. Go back to **Dashboard** and refresh to confirm your score and last topic are still saved.

## Screenshots

Screenshots are in the `screenshots/` folder.

### Homepage
![Homepage](screenshots/app/01-home.png)

### Register and Login
![Register page](screenshots/app/02-register.png)
![Login page](screenshots/app/03-login.png)

### Dashboard
![Dashboard](screenshots/app/04-dashboard.png)

### Subjects
![Subjects page](screenshots/app/05-subjects.png)
![Subjects search](screenshots/app/06-subjects-search.png)
![Mathematics notes](screenshots/app/07-subject-mathematics.png)
![English notes](screenshots/app/08-subject-english.png)
![Science notes](screenshots/app/09-subject-science.png)

### Practice and Quiz
![Practice questions](screenshots/app/10-practice.png)
![Quiz in progress](screenshots/app/11-quiz-in-progress.png)
![Quiz result](screenshots/app/12-quiz-result.png)

### Mobile
![Mobile homepage](screenshots/extra/03-mobile-home.png)
![Mobile menu](screenshots/extra/04-mobile-menu.png)

## Technical report and testing

- My full technical report (following Appendix B) is in [`docs/TECHNICAL-REPORT.md`](docs/TECHNICAL-REPORT.md).
- My 21 testing activities and results are in [`docs/TESTING.md`](docs/TESTING.md).
- My simple explanations of Next.js are in [`docs/NEXTJS-CONCEPTS.md`](docs/NEXTJS-CONCEPTS.md).
- Every screenshot is explained in [`screenshots/README.md`](screenshots/README.md).

## Use of AI

I used AI (ChatGPT) to help me write some of the code in this project. Since I am still learning React and Next.js, there were times I got stuck and used it to help me understand how something works or to fix a bug. For example it helped me figure out how to use `useEffect` correctly, how to structure the quiz marking logic, and how to pass props between components. I did not just copy and paste everything — I read through what it gave me, changed things to fit my project, and made sure I understood it before using it. It was like having someone explain things when I was confused. I wrote a full table of this in Section 10 (AI Use Log) of `docs/TECHNICAL-REPORT.md`.

## Security note

Passwords are saved as plain text in `localStorage`. This is only for a school demo — do not use real passwords. A real app would need a backend, password hashing, HTTPS, and a proper database.

## GitHub push dates (honest record)

The assignment asks for six pushes on Wednesdays, Fridays and Sundays. Here is what my Git history really shows so far:

| Required push day | Status | Actual commit(s) |
|---|---|---|
| Wednesday 23 December 2026 | Done (2 commits) | `e1fb4aa` Initial commit; `4b85acb` Update README with project details |
| Friday 25 December 2026 | Missed | — |
| Sunday 27 December 2026 | Done (3 commits, late bulk upload) | `46e399c` feat: initialize project with Next.js, React, and TypeScript setup; `9b4a100` update README for clarity; `90874f1` updated readme |
| Wednesday 30 December 2026 | Not yet | — |
| Friday 1 January 2027 | Not yet | — |
| Sunday 3 January 2027 | Not yet | — |

| Extra (not a scheduled day) | Tuesday 29 December 2026 | Corrected student technical report, weekly reports, README and screenshot notes | `2562521` docs: complete student technical report, progress reports and fix screenshot notes (plus this honest push-record update) |

I know that a push made on another day does not replace a missed push day, so I will make the remaining scheduled pushes honestly as I finish. I also still need to confirm on GitHub that my teacher (`tedeveloper1`) has been invited as a collaborator.

## Honesty declaration

- I declare that this project is my own work, as allowed by Rule 6, and I documented this use honestly.
- The GitHub history reflects my real work over the two weeks.
- I did not copy from a classmate, a website or a tutorial without understanding it and writing my own implementation.
- I used no real cryptocurrency, made no financial transaction and used fictional student information only.

## Project status

- The app is built and working locally.
- `npm run lint` and `npm run build` both pass with no errors, and all routes were checked on the local server.
- `docs/TECHNICAL-REPORT.md`, `docs/TESTING.md`, `docs/NEXTJS-CONCEPTS.md` and `screenshots/README.md` now match the real code.
- Still to do before final submission: complete the remaining scheduled GitHub pushes and confirm the teacher collaborator (`tedeveloper1`) on GitHub.

## Author

- **Name:** NKUSI KARERA ANGE
- **Class:** L5SODA
- **Index number:** *[write my index number here before submitting]*
- **GitHub:** `angelokarera`
- **Repo:** https://github.com/angelokarera/l5-sod-school-platform-1.git
