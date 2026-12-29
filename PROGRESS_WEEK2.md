# Progress Report — Week 2

| Field | My answer |
|---|---|
| Week | Week 2 (Days 8 to 14) |
| Student name, class and index number | NKUSI KARERA ANGE · L5SODA · *[write my index number here]* |
| GitHub username | `angelokarera` |
| Repository link | https://github.com/angelokarera/l5-sod-school-platform-1.git |
| Dates covered (Monday to Sunday) | Monday 28 December 2026 to Sunday 3 January 2027 |

## 1. What I completed this week

I finished the remaining features of the platform. I built `components/SearchFilter.jsx` with a search box, a subject dropdown, an optional difficulty dropdown, a result counter and a **Clear filters** button. I used it in `components/SubjectsExplorer.jsx` to search subject names, descriptions and topic titles, and in `components/PracticeClient.jsx` to search all 36 questions.

Then I built the Practice page so students can choose an option and click **Check answer** to see the correct answer and explanation. I built the interactive quiz in `components/QuizClient.jsx` with three screens: setup (subject, difficulty, length), quiz in progress (answers can be changed), and result (options are locked and the score is calculated with `Math.round((correct / total) * 100)`).

To save progress I created `lib/progress.js`, which stores quiz results in `smartSchoolResults` and studied subjects plus `lastTopic` in `smartSchoolProgress`. I added `ContinueLearningButton` under each topic and updated `app/dashboard/page.js` to show quiz counts, latest score, average progress, studied subjects, saved results and a **Continue here →** link.

For responsiveness, I changed the Navbar collapse breakpoint to `lg` and added `min-h-10` to small buttons. I checked 8 pages at 1280 px, 768 px and 375 px with no horizontal scrolling. I ran `npm run lint` and `npm run build` (both 0 errors) and checked all routes on my local server.

I also fixed my documentation so it matches the real code: I rewrote `docs/TECHNICAL-REPORT.md` with all Appendix B sections (including Research and Concepts and an AI Use Log), corrected old topic names and function names in `screenshots/README.md`, added the honest GitHub push table and the technical report link to `README.md`, and updated `docs/NEXTJS-CONCEPTS.md` and both weekly progress reports.

## 2. What I learned

I became more comfortable combining filter conditions with `&&`, locking buttons after a quiz is submitted, calculating percentages, saving and reading arrays/objects in `localStorage`, and fixing Next.js `Suspense` errors. I also learned that documentation must be checked against the real code, and that I should never invent push dates or results.

## 3. What challenged me

Next.js 16 needed `<Suspense>` boundaries in two places: for `useSearchParams()` on `/practice` and `/quiz`, and for `await params` on `/subjects/[id]` when `cacheComponents` is enabled. During browser testing, `/subjects/[id]` showed a console error before I wrapped the async part in `<Suspense>`. I also noticed my old `screenshots/README.md` still described old topic names and an old function name, and my technical report was missing the required research answers and AI Use Log.

## 4. How I solved the challenges

I wrapped `PracticeClient` and `QuizClient` in `<Suspense>` in their `page.js` files, and split `app/subjects/[id]/page.js` into a default wrapper with `<Suspense fallback={...}>` around an async `SubjectDetails` component. After that the console errors were gone and all 21 checks in `docs/TESTING.md` passed. I compared every documentation file with the code and corrected the topic names, function names, repository link and missing report sections.

## 5. What I will work on next

I will complete the remaining scheduled GitHub pushes (Wednesday 30 December, Friday 1 January and Sunday 3 January), confirm that my teacher `tedeveloper1` has been invited as a collaborator on GitHub, fill in my index number in the title page and reports, and practise a 10-minute live demonstration of each project before presenting.

## 6. Link to my GitHub repository

https://github.com/angelokarera/l5-sod-school-platform-1.git

## 7. Screenshots or other evidence

- `screenshots/app/04-dashboard.png` — dashboard with 75% latest score, progress bar, studied subjects and saved result.
- `screenshots/app/06-subjects-search.png` — searching "Algebra" finds Mathematics.
- `screenshots/app/10-practice.png` — filtered practice question with checked answer and explanation.
- `screenshots/app/11-quiz-in-progress.png` — quiz in progress with selectable options.
- `screenshots/app/12-quiz-result.png` — automatic marking: 75% from `(3 ÷ 4) × 100`.
- `screenshots/extra/01-dashboard-new.png` — empty dashboard for a new student.
- `screenshots/extra/02-quiz-setup.png` — quiz setup screen.
- `screenshots/extra/03-mobile-home.png` — homepage at phone width 375 px, no horizontal scrolling.
- `screenshots/extra/04-mobile-menu.png` — open mobile menu showing all 6 links.
- `screenshots/code/01-app-page-js.png` to `screenshots/code/10-app-subjects-id-page-js.png` — real code screenshots of 10 important files.

Every screenshot has an explanation in `screenshots/README.md`.

## Evidence of the weekly pushes

| Push | Date | What was pushed | Commit message(s) |
|---|---|---|---|
| Wednesday | Wednesday 30 December 2026 | Not yet at the time I am writing this (29 December) — I will push the corrected documentation then | — |
| Friday | Friday 1 January 2027 | Not yet | — |
| Sunday | Sunday 3 January 2027 | Not yet — I will push this report with the final Sunday push | — |
| Extra (not a scheduled day) | Tuesday 29 December 2026 | Completed Appendix B report, corrected screenshot notes, README and weekly reports | `2562521` docs: complete student technical report, progress reports and fix screenshot notes (plus this honest push-record update) |

I am writing this report on 29 December 2026, so I cannot honestly claim the three Week 2 scheduled pushes have happened yet. My verified commits so far are 23 December (`e1fb4aa`, `4b85acb`), 27 December (`46e399c`, `9b4a100`, `90874f1`) and 29 December (`2562521`). I still need to confirm the teacher collaborator (`tedeveloper1`) on GitHub.
