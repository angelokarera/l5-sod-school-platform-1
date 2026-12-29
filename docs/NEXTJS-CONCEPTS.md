# How I Used Next.js in This Project

*Written by Nkusi karera Ange (L5SOD A) in simple English so I can explain my own work.*

---

## 1. Next.js overview

Next.js is a React framework. React builds the parts of the page (components), and Next.js adds routing, layouts, server rendering and API routes around them. My project uses **Next.js 16.5.3 with the App Router**.

## 2. Differences between React and Next.js

- **React** is a library for building user interfaces with components and state.
- **Next.js** is built on top of React. It gives me **file-based routing** (a folder and `page.js` file becomes a URL), shared layouts, server rendering and route handlers.
- In plain React I would install a router such as React Router. In Next.js I just create folders inside `app/`.

## 3. Creating and running my project

I kept the existing project instead of starting again. The important commands are:

```bash
npm install      # install packages
npm run dev      # run the local development server at http://localhost:3000
npm run build    # create a production build (also checks for errors)
npm run lint     # check code quality with ESLint
```

The packages are listed in `package.json`: `next`, `react`, `react-dom`, and `tailwindcss` for styling.

## 4. My project folder structure

```text
l5-sod-school-platform/
  app/
    layout.jsx              Shared layout (Navbar + footer on every page)
    page.jsx                Homepage (/)
    loading.js              Loading skeleton
    error.js                Error boundary (Client Component)
    not-found.js            Friendly 404 page
    globals.css             Tailwind CSS import
    subjects/
      page.js               Subjects list (/subjects)
      [id]/page.js          Dynamic subject details (/subjects/mathematics, ...)
    practice/page.js        Practice questions (Stage 4)
    quiz/page.js            Interactive quiz (Stage 4)
    dashboard/page.js       Student dashboard
    login/page.js           Login form
    register/page.js        Registration form
    api/subjects/route.js   Optional JSON route handler
  components/
    Navbar.jsx              Reusable navigation bar
    SubjectCard.jsx         Reusable subject card
    QuizQuestion.jsx        Reusable question card
    ProgressBar.jsx         Reusable progress indicator
    SearchFilter.jsx        Reusable search + filter bar
    SubjectsExplorer.jsx    Search state for the Subjects page
    PracticeClient.jsx      Practice question list and checking
    QuizClient.jsx          Quiz setup, answering and marking
    ContinueLearningButton.jsx  Saves the last studied topic
  data/
    navigation.js           Navbar links
    subjects.js             Subjects and learning notes
    questions.js            36 multiple-choice questions
  lib/
    storage.js              Safe localStorage helpers
    auth.js                 Demo login/registration helpers
    progress.js             Saved quiz results and studied topics
  docs/
    NEXTJS-CONCEPTS.md      This explanation
    TECHNICAL-REPORT.md     My full technical report
    TESTING.md              My 21 testing activities
  screenshots/              Real app, code and mobile screenshots
  public/                   Static images
  PROGRESS_WEEK1.md         Week 1 progress report
  PROGRESS_WEEK2.md         Week 2 progress report
  README.md                 Project documentation
```

My starter files use `.jsx` and my new files use `.js`. **Both are plain JavaScript** — there is no TypeScript in the code I wrote. `.jsx` simply means the file contains JSX markup.

## 5. Pages using page.js

Each folder inside `app/` can have a `page.js` (or `page.jsx`). The file name is special to Next.js:

- `app/page.jsx` → `/`
- `app/subjects/page.js` → `/subjects`
- `app/login/page.js` → `/login`

I export one default React component from each page file.

## 6. Shared layouts using layout.js

`app/layout.jsx` wraps every page. I put `<Navbar />` and the footer there so I do not repeat them on every page:

```jsx
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <Navbar brand="Smart School" links={navLinks} />
        {children}
        <footer>...</footer>
      </body>
    </html>
  );
}
```

`children` is the page that Next.js puts inside the layout.

## 7. Navigation using next/link

I use `<Link href="/subjects">Subjects</Link>` from `next/link` instead of normal `<a>` tags. Next.js moves between pages quickly without a full page reload. All six required links are in `data/navigation.js` and rendered by `components/Navbar.jsx`.

## 8. Dynamic routes

`app/subjects/[id]/page.js` has square brackets, so `[id]` is a variable in the URL. For example, `/subjects/english` gives `id = "english"`.

In Next.js 15 and 16, `params` is a Promise, so I read it with `await`:

```jsx
export default function SubjectDetailPage({ params }) {
  return (
    <Suspense fallback={<p>Loading subject notes...</p>}>
      <SubjectDetails paramsPromise={params} />
    </Suspense>
  );
}

async function SubjectDetails({ paramsPromise }) {
  const { id } = await paramsPromise;
  const subject = getSubjectById(id);
  if (!subject) notFound();
  // ...show the subject and its topics
}
```

I also wrote `generateStaticParams()` to list the three valid ids ahead of time, and `notFound()` for unknown ids. Because `cacheComponents` is enabled, Next.js 16 also wants URL data (`params`) read inside a `<Suspense>` boundary. During testing this fixed the console errors on that page.

## 9. Server Components and Client Components

- **Server Components** (the default in the App Router) run on the server and send ready HTML. They are good for reading local data and showing pages like `/subjects` and `/subjects/[id]`. They cannot use `useState`, `useEffect` or `onClick`.
- **Client Components** run in the browser and can use hooks and events. My forms, dashboard, quiz and Navbar are Client Components because they need `useState`, `useEffect` and `localStorage`.

I keep Client Components only where interactivity is needed, and pass plain data from Server Components as props (for example `navLinks` from `layout.jsx` to `Navbar.jsx`).

## 10. The "use client" directive

Putting `"use client";` as the very first line of a file tells Next.js that this file is a Client Component. I use it in:

- `components/Navbar.jsx` (mobile menu state and logout)
- `app/login/page.js`, `app/register/page.js`, `app/dashboard/page.js` (state, events, localStorage)
- `components/SearchFilter.jsx`, `components/SubjectsExplorer.jsx`, `components/PracticeClient.jsx`, `components/QuizClient.jsx`, `components/ContinueLearningButton.jsx` (search, practice, quiz and progress buttons)
- `app/error.js` (React error boundaries must be Client Components because they use `reset()` on a button)

## 11. Loading interfaces using loading.js

`app/loading.js` shows a simple animated skeleton while a route is loading. It uses Tailwind's `animate-pulse` class.

## 12. Error handling using error.js

`app/error.js` catches errors in this app segment and shows a friendly message with a **Try again** button. The button calls `reset()`, which asks React to render the segment again. I also added `app/not-found.js` for missing pages and unknown subject ids.

## 13. Optional Route Handlers using route.js

`app/api/subjects/route.js` exports a `GET` function and returns JSON at `http://localhost:3000/api/subjects`. It reads my local `data/subjects.js` file; there is no backend database. This shows how Next.js can serve API responses from the same project.
