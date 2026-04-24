const Database = require('better-sqlite3');
const path = require('path');

// __dirname ensures DB is always found at server/data/learning.db
// regardless of which directory the process is started from
const DB_PATH = path.join(__dirname, 'data', 'learning.db');
const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    difficulty INTEGER NOT NULL,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    subject TEXT NOT NULL,
    started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    current_difficulty INTEGER DEFAULT 1,
    correct_streak INTEGER DEFAULT 0,
    wrong_streak INTEGER DEFAULT 0,
    total_answered INTEGER DEFAULT 0,
    total_correct INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS answers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    question_id INTEGER NOT NULL,
    selected_answer TEXT NOT NULL,
    is_correct INTEGER NOT NULL,
    difficulty_at_time INTEGER NOT NULL,
    answered_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

module.exports = db;
