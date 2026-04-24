const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');
const { adjustDifficulty } = require('./adaptive');

// Node version guard
const [major] = process.versions.node.split('.').map(Number);
if (major < 18) {
  console.error('ERROR: Node.js v18+ required. Found: ' + process.version);
  process.exit(1);
}

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// POST /api/sessions
app.post('/api/sessions', (req, res) => {
  const { subject } = req.body;
  if (!subject) return res.status(400).json({ error: 'subject is required' });
  const id = crypto.randomUUID();
  db.prepare(`INSERT INTO sessions (id, subject) VALUES (?, ?)`).run(id, subject);
  res.json({ sessionId: id, subject, current_difficulty: 1 });
});

// GET /api/sessions/:sessionId
app.get('/api/sessions/:sessionId', (req, res) => {
  const session = db.prepare(`SELECT * FROM sessions WHERE id = ?`).get(req.params.sessionId);
  if (!session) return res.status(404).json({ error: 'Session not found' });
  res.json(session);
});

// GET /api/questions/next?sessionId=xxx
app.get('/api/questions/next', (req, res) => {
  const { sessionId } = req.query;
  const session = db.prepare(`SELECT * FROM sessions WHERE id = ?`).get(sessionId);
  if (!session) return res.status(404).json({ error: 'Session not found' });

  // IDs already answered in this session
  const answered = db.prepare(`SELECT question_id FROM answers WHERE session_id = ?`)
    .all(sessionId).map(r => r.question_id);

  // Try current difficulty first, then adjacent difficulties
  const difficulties = [session.current_difficulty,
    session.current_difficulty === 1 ? 2 : session.current_difficulty - 1,
    session.current_difficulty === 3 ? 2 : session.current_difficulty + 1
  ].filter((v, i, a) => a.indexOf(v) === i);

  let question = null;

  if (session.subject === 'Mixed') {
    // Query without subject filter
    for (const diff of difficulties) {
      const candidates = db.prepare(
        'SELECT * FROM questions WHERE difficulty = ?'
      ).all(diff).filter(q => !answered.includes(q.id));
      
      if (candidates.length > 0) {
        question = candidates[Math.floor(Math.random() * candidates.length)];
        break;
      }
    }
  } else {
    for (const diff of difficulties) {
      const candidates = db.prepare(
        `SELECT * FROM questions WHERE subject = ? AND difficulty = ?`
      ).all(session.subject, diff).filter(q => !answered.includes(q.id));
      if (candidates.length > 0) {
        question = candidates[Math.floor(Math.random() * candidates.length)];
        break;
      }
    }
  }

  if (!question) return res.json({ done: true });

  // NEVER send correct_answer to frontend
  const { correct_answer, ...safeQuestion } = question;
  res.json(safeQuestion);
});

// POST /api/answers
app.post('/api/answers', (req, res) => {
  const { sessionId, questionId, selectedAnswer } = req.body;
  const session = db.prepare(`SELECT * FROM sessions WHERE id = ?`).get(sessionId);
  if (!session) return res.status(404).json({ error: 'Session not found' });

  const question = db.prepare(`SELECT * FROM questions WHERE id = ?`).get(questionId);
  if (!question) return res.status(404).json({ error: 'Question not found' });

  const isCorrect = selectedAnswer.toUpperCase() === question.correct_answer.toUpperCase();
  const updated = adjustDifficulty(session, isCorrect);

  db.prepare(`
    INSERT INTO answers (session_id, question_id, selected_answer, is_correct, difficulty_at_time)
    VALUES (?, ?, ?, ?, ?)
  `).run(sessionId, questionId, selectedAnswer, isCorrect ? 1 : 0, session.current_difficulty);

  db.prepare(`
    UPDATE sessions SET
      current_difficulty = ?,
      correct_streak = ?,
      wrong_streak = ?,
      total_answered = total_answered + 1,
      total_correct = total_correct + ?
    WHERE id = ?
  `).run(updated.current_difficulty, updated.correct_streak, updated.wrong_streak,
         isCorrect ? 1 : 0, sessionId);

  const sessionUpdated = db.prepare(`SELECT * FROM sessions WHERE id = ?`).get(sessionId);

  res.json({
    isCorrect,
    correctAnswer: question.correct_answer,
    new_difficulty: updated.current_difficulty,
    session_stats: {
      total_answered: sessionUpdated.total_answered,
      total_correct: sessionUpdated.total_correct,
      current_difficulty: sessionUpdated.current_difficulty
    }
  });
});

// GET /api/analytics/:sessionId
app.get('/api/analytics/:sessionId', (req, res) => {
  const session = db.prepare(`SELECT * FROM sessions WHERE id = ?`).get(req.params.sessionId);
  if (!session) return res.status(404).json({ error: 'Session not found' });

  const allAnswers = db.prepare(
    `SELECT * FROM answers WHERE session_id = ? ORDER BY answered_at ASC`
  ).all(req.params.sessionId);

  const accuracy = session.total_answered > 0
    ? Math.round((session.total_correct / session.total_answered) * 100) : 0;

  // Shape needed by react-chartjs-2 line chart
  const difficulty_history = allAnswers.map((a, i) => ({
    question_number: i + 1,
    difficulty_at_time: a.difficulty_at_time,
    is_correct: a.is_correct === 1
  }));

  const performance_by_difficulty = { 1: { correct: 0, total: 0 }, 2: { correct: 0, total: 0 }, 3: { correct: 0, total: 0 } };
  for (const a of allAnswers) {
    performance_by_difficulty[a.difficulty_at_time].total += 1;
    if (a.is_correct) performance_by_difficulty[a.difficulty_at_time].correct += 1;
  }

  res.json({
    total_answered: session.total_answered,
    total_correct: session.total_correct,
    accuracy_percent: accuracy,
    difficulty_history,
    performance_by_difficulty
  });
});



app.listen(3001, () => console.log('Server running on http://localhost:3001'));
