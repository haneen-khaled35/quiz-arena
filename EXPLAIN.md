#EXPLAIN

## 1. My personal settings
Student number: 09251137.
Digit sum S: 0 + 9 + 2 + 5 + 1 + 1 + 3 + 7 = 28.
Derived values:
- QUESTIONS_PER_ROUND = 6
- POINTS_PER_CORRECT = 20
- STREAK_BONUS = 10
- MIN_QUESTION_LENGTH = 15
- ACCENT_COLOUR = "#0f766e"

## 2. How the quiz keeps score
Each round uses QUESTIONS_PER_ROUND = 6, awarding POINTS_PER_CORRECT = 20 for a right answer plus STREAK_BONUS = 10 for consecutive streaks, with scoring helpers in js/stats.js.

## 3. How Loading works
Requests check response.ok to catch failed HTTP responses early and coordinate data loading with Promise.all before rendering the quiz.

## 4. Event delegation
A single delegated listener on the options container handles clicks across dynamically rendered answer buttons instead of binding separate listeners to each button.

## 5. A bug I fixed
Commit: <paste commit hash from git log --oneline -n 5>
In js/validate.js, option validation trims values, rejects empty strings, and checks uniqueness case-insensitively with Set so duplicate or blank options are blocked.

## 6. Features beyond Lectures 1-11
None.