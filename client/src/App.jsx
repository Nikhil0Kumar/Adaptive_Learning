import { useState } from 'react';
import axios from 'axios';
import Quiz from './components/Quiz';
import ResultsSummary from './components/ResultsSummary';

const SUBJECTS = [
  { id: 'Math', name: 'Math', icon: '🔢' },
  { id: 'Science', name: 'Science', icon: '🔬' },
  { id: 'History', name: 'History', icon: '🏛️' },
  { id: 'General Knowledge', name: 'General Knowledge', icon: '🌍' },
  { id: 'General Science', name: 'General Science', icon: '⚗️' },
  { id: 'English', name: 'English', icon: '📖' },
  { id: 'Hindi', name: 'Hindi', icon: '🇮🇳' }
];

function App() {
  const [screen, setScreen] = useState('home'); // "home" | "quiz" | "results"
  const [sessionId, setSessionId] = useState(null);
  const [subject, setSubject] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const startSession = async (selectedSubject) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post('/api/sessions', { subject: selectedSubject });
      setSessionId(response.data.sessionId);
      setSubject(selectedSubject);
      setScreen('quiz');
    } catch (err) {
      console.error(err);
      setError('Failed to start session. Ensure the server is running.');
    } finally {
      setLoading(false);
    }
  };



  const handleFinish = () => {
    setScreen('results');
  };

  const handleRestart = () => {
    setSessionId(null);
    setSubject('');
    setScreen('home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {screen === 'home' && (
          <div className="card text-center fade-in">
            <h1 className="text-4xl md:text-5xl font-serif font-semibold mb-4 text-white">
              Adaptive Learning System
            </h1>
            <p className="text-slate-400 mb-8 text-lg">
              Master subjects with our intelligent algorithm that adapts to your skill level in real-time.
            </p>

            {error && <div className="text-red-400 mb-4">{error}</div>}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {SUBJECTS.map(sub => (
                <button
                  key={sub.id}
                  onClick={() => setSubject(sub.id)}
                  className={`flex flex-col items-center justify-center py-4 px-6 rounded-xl border-2 transition-all duration-200 text-lg font-medium ${
                    subject === sub.id 
                      ? 'border-electric-blue bg-electric-blue/10 text-electric-blue' 
                      : 'border-slate-700 hover:border-electric-blue text-slate-300'
                  }`}
                >
                  <span className="text-3xl mb-2">{sub.icon}</span>
                  {sub.name}
                </button>
              ))}
              <button
                onClick={() => setSubject('Mixed')}
                className={`flex flex-col items-center justify-center py-4 px-6 rounded-xl border-2 transition-all duration-200 text-lg font-medium md:col-span-2 ${
                  subject === 'Mixed'
                    ? 'border-purple-500 bg-purple-500/10 text-purple-400'
                    : 'border-slate-700 hover:border-purple-500 text-slate-300'
                }`}
                style={subject === 'Mixed' ? { backgroundImage: 'linear-gradient(to right, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))' } : {}}
              >
                <span className="text-3xl mb-2">🎲</span>
                Mixed Quiz
              </button>
            </div>

            <div className="mb-10">
              <button
                onClick={() => startSession(subject)}
                disabled={!subject || loading}
                className="btn-primary w-full md:w-auto md:min-w-[250px] text-xl py-4"
              >
                {loading ? (
                  <div className="flex justify-center items-center">
                    <div className="loader mr-2 w-6 h-6 border-2"></div> Starting...
                  </div>
                ) : (
                  'Start Learning'
                )}
              </button>
            </div>
          </div>
        )}

        {screen === 'quiz' && (
          <Quiz 
            sessionId={sessionId} 
            subject={subject} 
            onFinish={handleFinish} 
          />
        )}

        {screen === 'results' && (
          <ResultsSummary 
            sessionId={sessionId} 
            onRestart={handleRestart} 
          />
        )}
      </div>
    </div>
  );
}

export default App;
