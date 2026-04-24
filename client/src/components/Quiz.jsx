import { useState, useEffect } from 'react';
import axios from 'axios';
import QuestionCard from './QuestionCard';
import ProgressBar from './ProgressBar';
import DifficultyBadge from './DifficultyBadge';

export default function Quiz({ sessionId, subject, onFinish }) {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null); // { isCorrect: boolean, correctAnswer: string }
  const [sessionStats, setSessionStats] = useState({
    total_answered: 0,
    total_correct: 0,
    current_difficulty: 1,
  });
  const [showFinishModal, setShowFinishModal] = useState(false);

  const fetchNextQuestion = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const response = await axios.get(`/api/questions/next?sessionId=${sessionId}`);
      if (response.data.done) {
        onFinish();
      } else {
        setCurrentQuestion(response.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNextQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  const handleAnswer = async (selectedAnswer) => {
    try {
      const response = await axios.post('/api/answers', {
        sessionId,
        questionId: currentQuestion.id,
        selectedAnswer
      });
      
      setFeedback({
        isCorrect: response.data.isCorrect,
        correctAnswer: response.data.correctAnswer
      });
      
      setSessionStats(response.data.session_stats);

      // Show feedback for 1.5 seconds, then fetch next
      setTimeout(() => {
        fetchNextQuestion();
      }, 1500);

    } catch (err) {
      console.error(err);
    }
  };

  if (loading && !currentQuestion) {
    return (
      <div className="card flex flex-col items-center justify-center min-h-[400px]">
        <div className="loader mb-4"></div>
        <p className="text-slate-400">Loading next question...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-slate-200">
            {subject === 'Mixed' ? '🎲 Mixed Quiz' : `${subject} Quiz`}
          </h2>
        </div>
        <DifficultyBadge level={sessionStats.current_difficulty} />
      </div>

      <ProgressBar 
        correct={sessionStats.total_correct} 
        total={sessionStats.total_answered} 
      />

      {currentQuestion && (
        <div className="relative fade-in">
          <QuestionCard 
            key={currentQuestion.id} // Forces re-render/animation on new question
            question={currentQuestion}
            onAnswer={handleAnswer}
            disabled={feedback !== null}
            isMixedMode={subject === 'Mixed'}
          />
          
          {feedback !== null && (
            <div className={`absolute -bottom-16 left-0 right-0 text-center text-lg font-bold p-3 rounded-lg fade-in ${
              feedback.isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {feedback.isCorrect 
                ? '✅ Correct!' 
                : `❌ Wrong! Answer was ${feedback.correctAnswer}`}
            </div>
          )}
        </div>
      )}

      {sessionStats.total_answered >= 3 && !feedback && (
        <div className="mt-16 text-center">
          <button
            onClick={() => setShowFinishModal(true)}
            className="border-2 border-red-500 text-red-400 py-2 px-6 rounded-lg hover:bg-red-500/10 font-medium transition-colors"
          >
            🏁 Finish Test
          </button>
        </div>
      )}

      {showFinishModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl fade-in">
            <h2 className="text-xl font-bold text-white mb-3">End Quiz Early?</h2>
            <p className="text-slate-300 mb-6">
              You've answered {sessionStats.total_answered} questions. Are you sure you want to see your results?
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowFinishModal(false)} 
                className="flex-1 border border-slate-500 text-slate-300 py-2 rounded-lg hover:bg-slate-700 transition-colors">
                Continue Quiz
              </button>
              <button onClick={onFinish}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors">
                Yes, Finish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
