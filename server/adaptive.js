// Streak-based adaptive difficulty algorithm
// 2 correct in a row → increase difficulty (max 3)
// 2 wrong in a row   → decrease difficulty (min 1)
// Streaks reset on any difficulty change

function adjustDifficulty(session, isCorrect) {
  let { current_difficulty, correct_streak, wrong_streak } = session;

  if (isCorrect) {
    correct_streak += 1;
    wrong_streak = 0;
    if (correct_streak >= 2 && current_difficulty < 3) {
      current_difficulty += 1;
      correct_streak = 0;
    }
  } else {
    wrong_streak += 1;
    correct_streak = 0;
    if (wrong_streak >= 2 && current_difficulty > 1) {
      current_difficulty -= 1;
      wrong_streak = 0;
    }
  }

  return { current_difficulty, correct_streak, wrong_streak };
}

module.exports = { adjustDifficulty };
