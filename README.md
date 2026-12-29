# QuizMaster — Interactive Quiz Application

**InternCircle Full Stack Web Development – Project 05**

QuizMaster is a modern, responsive, and fully interactive online quiz web application built purely with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**. Designed with a dark navy-and-purple glassmorphism aesthetic, it enables learners to test their knowledge across five curated categories, track progress in real time, review detailed explanations, and persist quiz history locally via the browser's `LocalStorage` API.

---

## Project Overview

QuizMaster simulates a professional online learning and assessment platform without relying on external frontend frameworks, backend servers, or databases. All quiz questions, categories, user selections, timers, scoring logic, and history tracking are handled cleanly using structured JavaScript arrays, objects, reusable ES6+ functions, and semantic HTML5.

---

## Features

- **Modern Glassmorphism UI**: Dark navy and purple gradient backdrop with frosted glass cards, crisp typography, smooth hover transitions, and subtle ambient lighting.
- **5 Curated Quiz Categories (60 Original Questions)**:
  - Java Programming (12 questions)
  - Python Programming (12 questions)
  - JavaScript (12 questions)
  - HTML & CSS (12 questions)
  - General Knowledge (12 questions)
- **Pre-Quiz Setup & Instructions**: Switch categories before starting, toggle the optional 10-minute timer on or off, and review quiz rules and keyboard shortcuts.
- **Interactive Quiz Engine**:
  - Randomized question and option order on every attempt (Fisher-Yates shuffle).
  - One question displayed at a time with four answer options (`A`–`D`).
  - Clear visual selection highlighting and optional "Clear selection" control.
  - Seamless `Previous` / `Next` navigation and clickable **Question Map** palette that preserves answers.
  - Live progress bar showing answered count and completion percentage.
- **Optional 10-Minute Countdown Timer**:
  - Updates every second and never displays negative time.
  - Visual warning states at 2 minutes (amber) and 30 seconds (pulsing red) with toast notifications.
  - Automatically submits the quiz when time expires and stops cleanly on manual submission or exit.
- **Confirmation Safeguards & Toasts**:
  - Confirmation modal before manual submission (highlighting any unanswered questions).
  - Confirmation prompts before restarting, exiting an active quiz, or clearing saved history.
  - Non-intrusive toast notifications for key actions and alerts.
- **Results Dashboard**:
  - Animated circular score progress ring displaying final percentage.
  - Tiered performance message based on actual score.
  - Breakdown of Total, Correct, Incorrect, and Unanswered questions plus time used.
- **Detailed Answer Review**:
  - Filter reviewed items by `All`, `Correct`, `Incorrect`, or `Unanswered`.
  - Side-by-side comparison of user answer vs. correct answer with color-coded status badges and explanations.
- **LocalStorage Persistence**:
  - Saves quiz history, category details, scores, time used, and completion timestamps.
  - Displays personal summary stats (`Quizzes Taken`, `Average Score`, `Best Score`, `Questions Answered`) and best-score badges on category cards.
  - Safely handles missing or corrupted stored JSON data.
- **Accessibility & Keyboard Navigation**:
  - Semantic HTML5 landmarks, ARIA attributes, skip link, and visible focus rings.
  - Keyboard shortcuts: `1`–`4` or `A`–`D` to select an option, `←`/`→` to move between questions, and `Escape` to close modals.
- **Fully Responsive Design**: Adapts smoothly across desktop monitors, laptops, tablets, and smartphones with CSS media queries.

---

## Technologies Used

- **HTML5** — Semantic markup and accessible structure
- **CSS3** — Custom properties, Flexbox, CSS Grid, glassmorphism (`backdrop-filter`), keyframe animations, and media queries
- **Vanilla JavaScript (ES6+)** — Arrays, objects, DOM manipulation, event delegation, timers, Fisher-Yates shuffling, and modular functions
- **LocalStorage API** — Client-side persistence for quiz history and stats

*(Zero frameworks, zero backend dependencies, zero build step required.)*

---

## Project Structure

```text
QuizMaster/
│
├── index.html      # Semantic HTML5 layout for Home, Setup, Quiz, Results & Modals
├── style.css       # Dark navy/purple glassmorphism theme & responsive styling
├── script.js       # Question bank (60 MCQs), quiz engine, timer, scoring & LocalStorage
└── README.md       # Project documentation
```

---

## Installation Steps

1. **Download or clone** the project folder to your local machine:
   ```bash
   git clone <your-repository-url>
   cd QuizMaster
   ```
2. Verify all four files (`index.html`, `style.css`, `script.js`, and `README.md`) are inside the `QuizMaster` folder.
3. No `npm install` or build commands are required.

---

## How to Run Using VS Code Live Server

1. Open **Visual Studio Code**.
2. Go to **File → Open Folder...** and select the `QuizMaster` folder.
3. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel (`Ctrl+Shift+X`) if not already installed.
4. Open `index.html`, right-click anywhere inside the editor, and choose **Open with Live Server** (or click **Go Live** in the bottom-right status bar).
5. QuizMaster will open automatically in your default browser (typically at `http://127.0.0.1:5500/`).

*(Alternatively, you can double-click `index.html` directly to open it in any modern browser.)*

---

## Quiz Functionality Explanation

1. **Data Modeling**: Each category is defined in the `categories` array and each question is stored in the `questions` array with `id`, `category`, `question`, `options` (exact 4 choices), `correctAnswer`, and `explanation`.
2. **State Management**: A centralized `state` object tracks the active view, selected category, randomized question list, current question index, selected answers map (`{ [questionId]: option }`), timer state, and latest result.
3. **Randomization**: On quiz start or retake, `shuffleArray()` runs the Fisher-Yates algorithm so both question order and option placement are randomized.
4. **Score Calculation**: On submission (manual or automatic on timeout), answers are compared strictly against `correctAnswer`, and the final score is computed with:
   ```javascript
   const percentage = (correctAnswers / totalQuestions) * 100;
   ```
5. **History Storage**: Validated attempt records are saved under the `quizmaster_history_v1` LocalStorage key inside `try/catch` blocks so storage failures or invalid JSON never break the app.

---

## Future Enhancements

- Difficulty filter (`Beginner`, `Intermediate`, `Advanced`) and customizable question count per session.
- Optional sound effects toggle for answer selection, timer warnings, and completion.
- Exportable quiz report / printable certificate view.
- Custom quiz builder allowing users to create and save their own question sets in LocalStorage.
- Light/Dark theme switcher with persisted preference.
- Leaderboard integration backed by a REST API and database.

---

## License

Created for educational and portfolio purposes as part of **InternCircle Full Stack Web Development – Project 05**.
