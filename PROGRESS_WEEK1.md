# Progress Report — Week 1

| Field | My answer |
|---|---|
| Week | Week 1 (Days 1 to 7) |
| Student name, class and index number | NKUSI KARERA ANGE · L5SODA · *[write my index number here]* |
| GitHub username | `angelokarera` |
| Repository link | https://github.com/angelokarera/l5-sod-school-platform-1.git |
| Dates covered (Monday to Sunday) | Monday 21 December 2026 to Sunday 27 December 2026 |

## 1. What I completed this week

I started by looking at the starter project and cleaning `app/globals.css` so it only has `@import "tailwindcss";`. I kept working in plain JavaScript (`.js` and `.jsx`). Then I prepared my data in `data/`: `navigation.js` with the 6 navbar links, `subjects.js` with Mathematics, English and Science (3 topics each), and `questions.js` with 36 multiple-choice questions (12 per subject, easy/medium/hard). I wrote a small `makeOptions()` helper so I do not type A, B, C, D over and over.

Next I changed `Navbar.jsx`, `SubjectCard.jsx` and `QuizQuestion.jsx` so they take props, and I created `ProgressBar.jsx` with 10 small Tailwind blocks. I put the Navbar and footer in `app/layout.jsx`, and I built the homepage in `app/page.jsx` using `.map()` with `key={subject.id}`.

For accounts I made `lib/storage.js`, `lib/auth.js`, `app/register/page.js` and `app/login/page.js` with controlled inputs, simple validation and a clear demo-only warning. I added `useEffect` to the Navbar so it shows the logged-in user.

Finally I made the App Router pages: `app/subjects/page.js`, the dynamic route `app/subjects/[id]/page.js`, `app/loading.js`, `app/error.js`, `app/not-found.js`, and the optional `app/api/subjects/route.js`. I also wrote `docs/NEXTJS-CONCEPTS.md` in my own simple words.

## 2. What I learned

I learned how props pass data from a parent to a child, how `useState` stores form values, why `localStorage` must only be read in the browser, how folders inside `app/` become routes, and when a file needs `"use client"`. I also learned that in Next.js 15/16 `params` is a Promise, so I must write `await params`.

## 3. What challenged me

First, ESLint gave me `react-hooks/set-state-in-effect` when I called `setState` directly inside `useEffect` in the Navbar. Second, the Navbar did not update right after login or logout — I had to refresh the page. Third, `params.id` did not work properly in Next.js 16.

## 4. How I solved the challenges

I wrapped the `localStorage` read inside `setTimeout(..., 0)` with `clearTimeout` cleanup, which also keeps the server HTML and browser HTML the same. I added a `smartSchoolAuthChanged` event in `lib/auth.js` and listened for it in `Navbar.jsx`. I changed the dynamic page to `const { id } = await params;`.

## 5. What I will work on next

In Week 2 I will build the search and filter bar, the practice page, the interactive quiz with automatic marking, saved progress on the dashboard, mobile checks, testing, screenshots and my final documentation. I will also make the remaining scheduled pushes on time.

## 6. Link to my GitHub repository

https://github.com/angelokarera/l5-sod-school-platform-1.git

## 7. Screenshots or other evidence

- `screenshots/app/01-home.png` — homepage with heading, quick numbers and subject cards.
- `screenshots/app/02-register.png` — registration form with validation notice.
- `screenshots/app/03-login.png` — login form.
- `screenshots/app/05-subjects.png` — subjects list page.
- `screenshots/app/07-subject-mathematics.png` — Mathematics notes on the dynamic route.
- `screenshots/app/08-subject-english.png` — English notes on the same dynamic route.
- `screenshots/app/09-subject-science.png` — Science notes on the same dynamic route.
- `screenshots/extra/05-not-found.png` — friendly 404 page.
- `screenshots/extra/06-api-subjects.png` — optional JSON API route.

All screenshots are explained one by one in `screenshots/README.md`.

## Evidence of the weekly pushes

| Push | Date | What was pushed | Commit message(s) |
|---|---|---|---|
| Wednesday | Wednesday 23 December 2026 | First README commits only (the app files were still on my computer) | `e1fb4aa` Initial commit; `4b85acb` Update README with project details and objectives and information |
| Friday | Friday 25 December 2026 | No push — I missed this scheduled day | — |
| Sunday | Sunday 27 December 2026 | Whole app, components, data, docs and screenshots uploaded together (late bulk upload, not small steps) | `46e399c` feat: initialize project with Next.js, React, and TypeScript setup; `9b4a100` update README for clarity; `90874f1` updated readme |

I am writing this honestly: the Friday push was missed, and the Sunday upload was one large commit instead of small steps. I still need to confirm on GitHub that my teacher `tedeveloper1` is a collaborator.
