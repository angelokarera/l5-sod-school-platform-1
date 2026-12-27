# Progress Report - Week 2

Name: NKUSI KARERA ANGE  
Class: L5SODA  
GitHub username: angelokarera  
Project: Smart School Learning and National Examination Revision Platform  
Git remote in project: https://github.com/nkusikarera/l5-sod-school-platform.git  

## What I worked on this week

This week I finished the remaining main features of the platform, tested how it looks on smaller screens, ran my checks and updated my documentation.

First I built `components/SearchFilter.jsx` as a reusable component with a search box, a subject dropdown, an optional difficulty dropdown, a result counter and a Clear filters button. I used it inside `components/SubjectsExplorer.jsx` so students can search subject names, descriptions and topic titles while filtering by subject at the same time. When nothing matches, it shows a simple message instead of leaving a blank screen.

Then I built the Practice page in `components/PracticeClient.jsx` and `app/practice/page.js`. All 36 questions are grouped by subject, and the search box, subject filter and difficulty filter all work together. Students can choose an option and click Check answer to see whether they got it right along with the explanation. Because `PracticeClient.jsx` uses `useSearchParams()`, I wrapped it in `<Suspense>` inside `app/practice/page.js`.

After that I worked on the interactive quiz in `components/QuizClient.jsx` and `app/quiz/page.js`. It has three screens: setup (choose subject, difficulty and length), quiz in progress (pick answers and change them if you want), and the result screen. Once the student submits, the option buttons are disabled so answers cannot be changed, and the score is calculated using `Math.round((correct / total) * 100)`. It shows the total questions, correct answers, wrong answers, percentage, a short performance message and explanations.

To save progress, I created `lib/progress.js` which writes finished quizzes to `smartSchoolResults` and keeps track of studied subjects and the last topic in `smartSchoolProgress`. I added `components/ContinueLearningButton.jsx` under each topic on `/subjects/[id]` so students can click "Mark topic as studied" and come back to it from the dashboard. I updated `app/dashboard/page.js` to read everything in `useEffect` and show the welcome message, email, number of completed quizzes, latest score, average progress bar, Continue Learning section, studied subjects and saved quiz results.

For responsiveness, I checked the layout on desktop, tablet and phone widths using Tailwind CSS classes. I changed the navbar collapse breakpoint to `lg` so tablet screens use the mobile menu instead of crowding all six links, and I added `min-h-10` to smaller buttons so they are easier to tap on a phone.

I ran `npm run lint` and `npm run build` and both passed with no errors. My test checklist is in `docs/TESTING.md`, my screenshots are in `screenshots/`, and I rewrote `README.md` with setup instructions, features, screenshots and project status. I also removed `docs/TECHNICAL-REPORT.pdf` because I do not want the old PDF in the project while I am still updating the markdown report.

## Problems I ran into

Next.js 16 gave me a couple of build and warning issues with `Suspense`. Both `useSearchParams()` (on Practice and Quiz) and `await params` (on `/subjects/[id]` with `cacheComponents` enabled) needed to be wrapped inside `<Suspense>` boundaries with simple loading fallbacks. Once I did that, the warnings cleared and the build passed cleanly.

When reviewing my own files at the end, I also noticed a few things that got out of sync:

- `screenshots/README.md` still mentions old topic names for English and Science, and calls a function `loginUser()` instead of `findUserForLogin()` and `logInUser()`.
- Some older screenshots still show the old navbar icons from before I switched `Navbar.jsx` to plain text labels (`SS` and `Menu`/`Close`).
- `docs/TECHNICAL-REPORT.md` still needs to follow every heading from Appendix B, especially Research and Concepts and an AI Use Log.

I also noticed that because everything is stored in browser `localStorage`, quiz results and progress are shared in the browser rather than separated for each user account. That is fine for a school demo, as long as I explain it clearly as a limitation.

## What I learned

This week made me much more comfortable combining filter conditions in JavaScript, disabling buttons after a quiz is submitted, calculating percentages properly, saving and reading arrays/objects in `localStorage`, and fixing Next.js `Suspense` errors. I also learned that I should double-check my README and notes against the real code instead of assuming they still match.

## What is left to do

The app itself runs and builds cleanly (`npm run lint` and `npm run build` both pass with 0 errors), and I still have a few finishing tasks before final submission:

- Update `screenshots/README.md` so the topic names and function names match the real code (and retake screenshots if I want them to show the updated navbar text).
- Update `docs/TECHNICAL-REPORT.md` to match all Appendix B sections, including Research and Concepts and an AI Use Log.
- Confirm whether I should keep the `nkusikarera` remote URL or switch to `angelokarera`.
- Commit and push the finished files to GitHub following the Wednesday, Friday and Sunday schedule (only the first two README commits are pushed so far).
- Check on GitHub that `tedeveloper1` has been invited as a collaborator.
