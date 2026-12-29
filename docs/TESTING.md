# Testing Checklist and Results

**Student:** Nkusi karera Ange  
**Class:** L5SOD A  
**Date:** 26 December 2026

## Introduction

After finishing my Smart School Learning and National Examination Revision Platform, I tested the website to make sure everything was working well.

I opened the website in Google Chrome using `http://localhost:3000`. I also checked the project using `npm run build` and `npm run lint`.

Below are the tests I did and the results I got.

## 21 Testing Activities

| No. | Feature Tested | What I Did | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| T1 | Homepage | Opened the homepage. | The homepage should show the title, information and links. | The title, information and links were displayed correctly. | PASSED |
| T2 | Navigation Bar | Clicked all 6 navigation links. | All links should work. | All 6 links opened the correct pages. | PASSED |
| T3 | Registration | Registered using correct student details. | The system should create an account. | The account was created successfully. | PASSED |
| T4 | Wrong Registration | Tried registering with empty fields, wrong email and different passwords. | The system should show error messages. | The correct error messages were displayed. | PASSED |
| T5 | Login | Logged in using the correct email and password. | The student should enter the dashboard. | Login worked and the dashboard opened. | PASSED |
| T6 | Wrong Login | Tried logging in with a wrong password. | The system should reject the login. | The system showed an error message and did not allow login. | PASSED |
| T7 | Logout | Clicked the Logout button. | The student should leave the account. | Logout worked and returned me to the homepage. | PASSED |
| T8 | Dashboard | Opened the student dashboard. | It should show student details and learning progress. | Student details, quiz score and progress were displayed. | PASSED |
| T9 | Subject Pages | Opened Mathematics, English and Science. | Each subject should open correctly. | All three subjects opened with the correct information. | PASSED |
| T10 | Learning Topics | Checked the topics in each subject. | Each subject should have at least 3 topics. | Each subject had 3 topics with notes and examples. | PASSED |
| T11 | Practice Questions | Checked questions in all subjects. | Each subject should have at least 10 questions. | Each subject had 12 questions, making 36 questions in total. | PASSED |
| T12 | Selecting Answers | Selected and changed quiz answers. | Students should be able to change answers before submitting. | I was able to select and change my answers. | PASSED |
| T13 | Submit Quiz | Clicked Submit Quiz. | The system should show quiz results. | The results and explanations were displayed. | PASSED |
| T14 | Automatic Marking | Submitted 4 questions with 3 correct answers. | The system should calculate the score automatically. | The system calculated 75%, with 3 correct and 1 wrong answer. | PASSED |
| T15 | Saving Progress | Refreshed the dashboard. | Saved progress should remain available. | My quiz results and studied topics were still saved. | PASSED |
| T16 | Quiz Results | Checked saved results on the dashboard. | The dashboard should show quiz scores. | It showed 3 correct, 1 wrong and 75%. | PASSED |
| T17 | Search | Searched for Algebra and Triangle. | The system should show matching results. | The correct subjects and questions were displayed. | PASSED |
| T18 | Search and Filters | Used search and filters together. | The system should show matching results. | Search and filters worked correctly, including the no-results message. | PASSED |
| T19 | Loading and Error Pages | Tested the loading page and error page. | The pages should display the correct messages. | Both pages worked, and the Try Again button worked correctly. | PASSED |
| T20 | Mobile Design | Opened the website on a 375px screen. | The website should fit mobile screens. | The website fitted the screen, and the mobile menu worked correctly. | PASSED |
| T21 | General Testing | Ran build, lint and checked browser errors. | The project should have no errors. | Build completed, lint had 0 errors and the browser had 0 errors. | PASSED |

**Final Result: 21 out of 21 tests passed.**

## Additional Screen Testing (Stage 5)

I also tested the website on three different screen sizes:

- Desktop: 1280px
- Tablet: 768px
- Mobile: 375px

I tested 8 pages on these screen sizes, making 24 checks.

**Results:**

1. All pages opened correctly.
2. No horizontal scrolling was found.
3. The desktop navigation showed all 6 links.
4. On mobile and tablet, the menu button appeared.
5. The mobile menu opened correctly.
6. Buttons were easy to click.
7. Text was clear and easy to read.

All 24 checks passed.

## Problem Found and Fixed

During testing, I found one error on the subject details page.

The error was related to how Next.js was loading subject information.

I changed the page code and used Suspense to fix the problem.

After fixing it, I tested the website again and the error was gone.

## How to Test the Project Again

To test the website again, follow these steps:

1. Open the project in Visual Studio Code.
2. Open the terminal.
3. Type `npm run dev`.
4. Open Chrome.
5. Visit `http://localhost:3000`.
6. Register or use the demo account.
7. Test the different pages and features.
8. Run `npm run build`.
9. Run `npm run lint`.

**Demo account:**

- Email: `ange@school.rw`
- Password: `123456`

Note: This is a demo account. The system saves account information in the browser's localStorage. Do not use a real password.

## Conclusion

After testing my project, I found that all the main features were working correctly.

All 21 tests passed. I also checked the website on computers, tablets and mobile phones.

I found one problem during testing and fixed it successfully.

I learned that testing is important because it helps me find and fix problems and make sure the website works correctly.