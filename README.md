# Adaptive Learning System

A complete full-stack web application that dynamically adjusts quiz difficulty based on user performance.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Chart.js
- **Backend**: Node.js, Express, better-sqlite3
- **Database**: SQLite (file-based, no external setup)

## Setup & Run

### Prerequisites
- Node.js v18+ (Required for `crypto.randomUUID()` and native fetch/ESM features)
- npm v9+

### Installation

```bash
# 1. Navigate to the project root
cd adaptive-learning

# 2. Install server dependencies
npm install

# 3. Seed the database (creates 60 questions across 3 subjects and 3 difficulties)
npm run seed

# 4. Install client dependencies
cd client && npm install && cd ..

# 5. Run both backend and frontend concurrently
npm run dev:all
```

Once running, open your browser to `http://localhost:5173`.

## Features
- **Adaptive Algorithm**: The system increases difficulty after 2 consecutive correct answers and decreases it after 2 consecutive wrong answers.
- **Real-time Feedback**: Users get immediate feedback on whether their answer was correct or wrong.
- **Analytics Dashboard**: After a session, users can view their accuracy, performance breakdown by difficulty level, and a progression chart.
