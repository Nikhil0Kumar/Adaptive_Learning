import { useState, useEffect } from 'react';
import axios from 'axios';
import Analytics from './Analytics';

export default function ResultsSummary({ sessionId, onRestart }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) return;
    const fetchAnalytics = async () => {
      try {
        const response = await axios.get(`/api/analytics/${sessionId}`);
        setData(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="card flex flex-col items-center justify-center min-h-[400px]">
        <div className="loader mb-4"></div>
        <p className="text-slate-400">Crunching your numbers...</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="card fade-in">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-serif font-bold text-white mb-2">Quiz Complete!</h2>
        <div className="text-5xl font-bold text-electric-blue mb-2">
          {data.accuracy_percent}%
        </div>
        <p className="text-slate-400 text-lg">
          You got {data.total_correct} out of {data.total_answered} correct
        </p>
      </div>

      <div className="mb-10 bg-slate-900 rounded-xl p-4 shadow-inner">
        <h3 className="text-lg font-semibold text-slate-300 mb-4 text-center">Your Difficulty Progression</h3>
        <div className="h-[250px] w-full">
          <Analytics difficultyHistory={data.difficulty_history} />
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-xl font-semibold text-white mb-4">Performance Breakdown</h3>
        <div className="overflow-hidden rounded-xl border border-slate-700">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-800 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-6 py-4 font-medium">Difficulty</th>
                <th className="px-6 py-4 font-medium">Questions</th>
                <th className="px-6 py-4 font-medium">Correct</th>
                <th className="px-6 py-4 font-medium">Accuracy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700 bg-slate-800/50">
              {[1, 2, 3].map((level) => {
                const stats = data.performance_by_difficulty[level];
                const acc = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
                const labels = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
                const colors = { 1: 'text-green-400', 2: 'text-yellow-400', 3: 'text-red-400' };
                
                return (
                  <tr key={level} className="hover:bg-slate-700/50 transition-colors">
                    <td className={`px-6 py-4 font-semibold ${colors[level]}`}>{labels[level]}</td>
                    <td className="px-6 py-4">{stats.total}</td>
                    <td className="px-6 py-4">{stats.correct}</td>
                    <td className="px-6 py-4">
                      {stats.total > 0 ? `${acc}%` : '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center">
        <button onClick={onRestart} className="btn-primary w-full md:w-auto md:min-w-[200px]">
          Play Again
        </button>
      </div>
    </div>
  );
}
