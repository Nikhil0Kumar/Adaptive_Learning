import { useEffect, useState } from 'react';

export default function DifficultyBadge({ level }) {
  const [animateClass, setAnimateClass] = useState('');

  useEffect(() => {
    // Trigger animation when level changes
    setAnimateClass('badge-scale');
    const timer = setTimeout(() => setAnimateClass(''), 400);
    return () => clearTimeout(timer);
  }, [level]);

  let config = { text: 'Unknown', color: 'text-slate-400', bg: 'bg-slate-800' };
  
  if (level === 1) {
    config = { text: '🟢 Easy', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/20' };
  } else if (level === 2) {
    config = { text: '🟡 Medium', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' };
  } else if (level === 3) {
    config = { text: '🔴 Hard', color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/20' };
  }

  return (
    <div className={`px-4 py-1.5 rounded-full border ${config.bg} ${config.color} font-semibold text-sm shadow-sm ${animateClass}`}>
      {config.text}
    </div>
  );
}
