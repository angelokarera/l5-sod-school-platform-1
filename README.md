# Smart School Learning and National Examination Revision Platform

This is my Level 5 Software Development (L5SODA) vacation assignment project. I built it to help students revise for national examinations in one simple website.

## Project Description

Preparing for national exams can be stressful when notes, past questions, and quiz scores are in different places. I built the **Smart School Learning and National Examination Revision Platform** so students can:

- read short revision notes for different school subjects,
- search and filter exam-style multiple-choice questions,
- practise questions one by one and check the explanation,
- take an interactive quiz that marks itself automatically,
- create a simple demo student account and see their saved progress on a dashboard.

I am still learning React and Next.js, so I kept the code simple, organised into small folders, and written in plain JavaScript with short comments explaining what each file does.

## Project Objectives

When starting this assignment, these were my main goals:

1. Build a clean homepage that explains what the platform is for and links to the main pages.
2. Create a responsive navigation bar with six working links: **Home, Subjects, Practice, Quiz, Dashboard, and Login**.
3. Let students register, log in, and log out using a demo account saved in browser `localStorage`.
4. Add learning subjects with at least three short revision topics per subject (notes, key points, and examples).
5. Add at least two subjects with 10 or more multiple-choice questions each. In my project I have **3 subjects and 36 questions (12 per subject)**.
6. Make a search box and filters (subject and difficulty) that work together and show a friendly message when nothing matches.
7. Build an interactive quiz where students can change answers before submitting, lock answers after submitting, and see their score automatically using:
   `Score = (Correct Answers / Total Questions) × 100`
8. Save users, quiz results, and the last studied topic in `localStorage` so they stay after refreshing the page.
9. Show student details, completed quizzes, latest score, overall progress bar, studied subjects, and saved results on a dashboard.
10. Style everything with Tailwind CSS so it works well on desktop, tablet, and phone screens without horizontal scrolling.

## Main Features

| Feature | What it does | Main files |
|---|---|---|
| Homepage | Introduces the platform, shows quick stats (3 subjects, 36 questions), subject cards, and how to use it | `app/page.jsx` |
| Navigation Bar | 6 working links, shows the logged-in student's first name and Logout button, collapses into a Menu button on smaller screens | `data/navigation.js`, `components/Navbar.jsx` |
| Registration & Login | Controlled forms with required field, email, password length, match, and duplicate email checks | `app/register/page.js`, `app/login/page.js`, `lib/auth.js` |
| Dashboard | Shows welcome message, email, completed quizzes, latest score, progress bar, Continue Learning link, studied subjects, and saved results | `app/dashboard/page.js`, `components/ProgressBar.jsx` |
| Subjects & Dynamic Notes | 3 subjects (Mathematics, English, Science), each with 3 topics, key points, examples, and a "Mark topic as studied" button | `data/subjects.js`, `app/subjects/page.js`, `app/subjects/[id]/page.js`, `components/ContinueLearningButton.jsx` |
| Practice Questions | 36 multiple-choice questions organised by subject with a "Check answer" button and explanation | `data/questions.js`, `components/PracticeClient.jsx`, `components/QuizQuestion.jsx` |
| Interactive Quiz | Setup screen, answer selection (changeable before submit), locked answers after submit | `components/QuizClient.jsx` |
| Automatic Quiz Marking | Calculates `(correct / total) × 100`, shows total, correct, wrong, percentage, and a performance message | `components/QuizClient.jsx` |
| Progress Tracking | Saves quiz results and the last studied topic in `localStorage` | `lib/storage.js`, `lib/progress.js` |
| Search & Filtering | Search box + subject filter on Subjects, and search + subject + difficulty filters on Practice | `components/SearchFilter.jsx`, `components/SubjectsExplorer.jsx`, `components/PracticeClient.jsx` |
| Responsive Design | Built with Tailwind CSS utility classes for desktop, tablet, and mobile | All components and pages |

I also added these Next.js App Router features:
- `app/loading.js` for a loading skeleton while a route prepares
- `app/error.js` for friendly error handling with a **Try again** button
- `app/not-found.js` for unknown URLs like `/subjects/unknown`
- `app/api/subjects/route.js` as a small optional GET route returning the subjects as JSON (no database)

### Subjects Included

- **Mathematics** — Numbers and Operations, Algebra Basics, Geometry and Shapes (12 questions)
- **English** — Parts of Speech, Tenses and Verb Agreement, Sentences and Reported Speech (12 questions)
- **Science** — Plants and Photosynthesis, The Human Body, Energy, Water and Forces (12 questions)

## Technologies Used

- **Next.js (16.5.3)** with the **App Router** for folder-based routing, shared layout, dynamic routes, Server/Client Components, loading/error files, and an optional JSON route handler.
- **React (19.3.1)** for functional components, JSX, props, `useState`, `useEffect`, event handling, conditional rendering, and lists with keys.
- **Plain JavaScript** (`.js` and `.jsx` files). All the code I wrote is plain JavaScript. *(Note: the starter config files `next.config.ts` and `tsconfig.json` came with the initial template and were kept so the build keeps working.)*
- **Tailwind CSS (4.3.3)** for all styling. `app/globals.css` only contains `@import "tailwindcss";`.
- **Browser `localStorage`** to store demo accounts, the logged-in user, quiz results, and learning progress.
- **ESLint** (`npm run lint`) to catch common code problems.

I did not install any extra UI, chart, or state-management libraries.

## Project Folder Structure

```text
l5-sod-school-platform/
  app/
    layout.jsx                 Shared layout with Navbar and footer
    page.jsx                   Homepage (/)
    globals.css                Tailwind CSS import
    loading.js                 Loading skeleton
    error.js                   Error page ("use client")
    not-found.js               Friendly 404 page
    register/page.js           Registration form
    login/page.js              Login form
    dashboard/page.js          Student dashboard
    subjects/page.js           Subjects list with search and filter
    subjects/[id]/page.js      Dynamic route for each subject's notes
    practice/page.js           Practice questions page
    quiz/page.js               Interactive quiz page
    api/subjects/route.js      Optional GET JSON route handler
  components/
    Navbar.jsx                 Responsive, auth-aware navigation bar
    SubjectCard.jsx            Reusable subject card
    QuizQuestion.jsx           Reusable multiple-choice question card
    ProgressBar.jsx            Reusable 10-block Tailwind progress bar
    SearchFilter.jsx           Reusable search and filter bar
    SubjectsExplorer.jsx       Search/filter logic for Subjects page
    PracticeClient.jsx         Practice question checking and filters
    QuizClient.jsx             Quiz setup, answering, marking, and results
    ContinueLearningButton.jsx Marks a topic as studied in localStorage
  data/
    navigation.js              The 6 navbar links
    subjects.js                3 subjects and 9 learning topics
    questions.js               36 multiple-choice questions
  lib/
    storage.js                 Safe localStorage helper functions
    auth.js                    Demo registration, login, and logout helpers
    progress.js                Saves quiz results and last studied topic
  docs/
    NEXTJS-CONCEPTS.md         My simple notes on Next.js concepts
    TESTING.md                 My 21-item testing checklist and results
    TECHNICAL-REPORT.md        My technical report draft
  screenshots/
    app/                       12 main app screenshots
    extra/                     Mobile, empty state, quiz setup, 404, API screenshots
    code/                      10 screenshots of my source code files
    README.md                  Notes about each screenshot
  public/                      Static files
  PROGRESS_WEEK1.md            Week 1 progress report
  PROGRESS_WEEK2.md            Week 2 progress report
  README.md                    This file
  package.json                 Project dependencies and scripts
```

## Installation Instructions

Make sure you have **Node.js** (version 20 or newer) installed on your computer.

```bash
# 1. Clone the repository (or open the existing project folder)
git clone https://github.com/nkusikarera/l5-sod-school-platform.git

# 2. Move into the project folder
cd l5-sod-school-platform

# 3. Install the required packages
npm install
```

## How to Run the Application

To start the development server:

```bash
npm run dev
```

Then open **http://localhost:3000** in your browser.

Other useful commands:

```bash
npm run build   # Builds the app for production and checks for build errors
npm run lint    # Runs ESLint to check code quality
npm run start   # Runs the built production app (after npm run build)
```

### Quick Demo Flow

1. Open **Home** (`/`) to see the overview and subjects.
2. Go to **Register** (`/register`) and create a demo account (do **not** use a real password).
3. Go to **Login** (`/login`) to sign in and open the **Dashboard** (`/dashboard`).
4. Open **Subjects** (`/subjects`), try searching or filtering, then open a subject and click **Mark topic as studied**.
5. Open **Practice** (`/practice`), filter by subject or difficulty, pick an option, and click **Check answer**.
6. Open **Quiz** (`/quiz`), choose your options, answer the questions, and click **Submit Quiz** to see automatic marking.
7. Go back to **Dashboard** (`/dashboard`) and refresh the page to confirm your saved score and last topic are still there.

## Screenshots

All screenshots are stored in the `screenshots/` folder (plus extra views in `screenshots/extra/` and code views in `screenshots/code/`).

*(Note: some screenshots were captured before I changed the navbar badge and mobile button from icons to simple text labels `SS` and `Menu`/`Close`, so a few small header icons look slightly different from the current code.)*

### Homepage
![Homepage](screenshots/app/01-home.png)

### Register and Login
![Register page](screenshots/app/02-register.png)
![Login page](screenshots/app/03-login.png)

### Student Dashboard
![Dashboard with saved progress](screenshots/app/04-dashboard.png)

### Subjects and Dynamic Subject Pages
![Subjects page](screenshots/app/05-subjects.png)
![Subjects search results](screenshots/app/06-subjects-search.png)
![Mathematics notes](screenshots/app/07-subject-mathematics.png)
![English notes](screenshots/app/08-subject-english.png)
![Science notes](screenshots/app/09-subject-science.png)

### Practice and Quiz
![Practice questions](screenshots/app/10-practice.png)
![Quiz in progress](screenshots/app/11-quiz-in-progress.png)
![Quiz result with automatic marking](screenshots/app/12-quiz-result.png)

### Mobile View
![Mobile homepage](screenshots/extra/03-mobile-home.png)
![Mobile menu open](screenshots/extra/04-mobile-menu.png)

## Important Security Note

The registration and login feature uses browser **`localStorage`**, and passwords are saved as plain text inside the browser. This is **only for this school demonstration** and is **not safe for a real website**. Do not enter real passwords or personal information. A real production app would need a backend server, password hashing, HTTPS, and a proper database.

Also, quiz results and learning progress are saved in the same browser storage (`smartSchoolResults` and `smartSchoolProgress`), so they are shared in that browser instead of being separated per user account.

## Project Status

- **Application code:** Built and working locally.
  - `npm run lint` passed with 0 errors and 0 warnings.
  - `npm run build` passed and generated all 15 routes cleanly.
  - Testing notes and results are documented in `docs/TESTING.md`.
- **Documentation & GitHub submission (still finishing):**
  - I still need to double-check `screenshots/README.md` and `docs/TECHNICAL-REPORT.md` so every single detail matches the current code and Appendix B headings.
  - I still need to commit and push my finished project files to GitHub and verify the teacher collaborator invitation (`tedeveloper1`) and scheduled push history.

## Author Information

- **Name:** NKUSI KARERA ANGE
- **Class:** L5SODA
- **GitHub username:** `angelokarera`
- **Configured Git remote:** `https://github.com/nkusikarera/l5-sod-school-platform.git`
