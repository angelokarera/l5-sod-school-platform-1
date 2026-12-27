# Progress Report - Week 1

Name: NKUSI KARERA ANGE  
Class: L5SODA  
GitHub username: angelokarera  
Project: Smart School Learning and National Examination Revision Platform  
Git remote in project: https://github.com/nkusikarera/l5-sod-school-platform.git  

## What I worked on this week

This week I focused on understanding my starter project instead of throwing it away and starting again. I checked the files I already had in `app/` and `components/`, cleaned up `app/globals.css` so it only imports Tailwind CSS (`@import "tailwindcss";`), and kept working in plain JavaScript. The starter already had some `.jsx` files, so I left them as they were and made my new files `.js`.

After that I prepared my data inside the `data/` folder:

- `data/navigation.js` with the six links for the navbar (Home, Subjects, Practice, Quiz, Dashboard, Login).
- `data/subjects.js` with Mathematics, English and Science. Each subject has 3 short topics with a summary, key points and an example.
- `data/questions.js` with 36 multiple-choice questions (12 per subject, split into easy, medium and hard). I wrote a small `makeOptions()` helper function so I did not have to type the A, B, C, D structure over and over.

Next I updated `Navbar.jsx`, `SubjectCard.jsx` and `QuizQuestion.jsx` so they take props instead of having everything hard-coded inside them. I also created `ProgressBar.jsx` using 10 Tailwind blocks. I moved the navbar and footer into `app/layout.jsx` so they show on every page automatically, and I built the homepage in `app/page.jsx` using `.map()` to render the subject cards with `subject.id` as the key.

For login and registration, I first made `lib/storage.js` with helper functions for `localStorage`. I had to check `typeof window === "undefined"` because Next.js runs on the server first and `localStorage` does not exist there. Then I created `lib/auth.js` with functions to register a user, find a user when logging in, save the logged-in user, and log out. I built `app/register/page.js` and `app/login/page.js` as controlled forms using `useState`, `onChange` and `onSubmit`, with simple validation and a warning that this login is only for a school demo and not safe for real passwords. I also added `"use client"` and `useEffect` to `Navbar.jsx` so it shows the user's first name and a Logout button when someone logs in.

Finally, I worked on the Next.js App Router pages:

- `app/subjects/page.js` for the list of subjects
- `app/subjects/[id]/page.js` for dynamic subject pages using `generateStaticParams()`, `await params` and `notFound()`
- `app/loading.js` for a simple loading skeleton
- `app/error.js` for friendly error messages with a Try again button
- `app/not-found.js` for unknown URLs
- `app/api/subjects/route.js` as a small optional GET route returning the subjects as JSON

I also wrote down what I understood about Next.js in `docs/NEXTJS-CONCEPTS.md` so I can revise before presenting.

## Problems I ran into

The first problem was an ESLint warning (`react-hooks/set-state-in-effect`) when I called `setState` directly inside `useEffect` in the navbar. Wrapping the `localStorage` read inside `setTimeout(..., 0)` with a cleanup function fixed it.

The second problem was that the navbar did not update immediately after logging in or logging out. I had to refresh the page to see the change. I fixed that by firing a custom `smartSchoolAuthChanged` event in `lib/auth.js` and listening for it inside `Navbar.jsx`.

I also learned that in Next.js 16 `params` is a Promise, so writing `params.id` directly did not work properly. Using `const { id } = await params;` solved it.

## What I learned

This week helped me understand props, controlled forms, why we only touch `localStorage` in the browser, how folders inside `app/` become routes, and when to use `"use client"` for interactive components.

## GitHub status

So far on GitHub I have two commits from Wednesday 23 December 2026:

- `e1fb4aa` - Initial commit
- `4b85acb` - Update README with project details and objectives and information

My new app files, docs and screenshots are still local on my computer and have not been pushed yet. I still need to follow the Wednesday, Friday and Sunday push schedule and make sure teacher `tedeveloper1` is invited as a collaborator on GitHub.

## Plan for Week 2

Next week I want to build the search and filter bar, the practice questions page, the interactive quiz with automatic marking, saved progress on the dashboard, mobile checks, testing, screenshots and documentation.
