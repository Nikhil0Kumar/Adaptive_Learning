import { useState } from 'react';

const SUBJECT_ICONS = {
  'Math': '🔢',
  'Science': '🔬',
  'History': '🏛️',
  'General Knowledge': '🌍',
  'General Science': '⚗️',
  'English': '📖',
  'Hindi': '🇮🇳'
};

export default function QuestionCard({ question, onAnswer, disabled, isMixedMode }) {
  const [selectedLetter, setSelectedLetter] = useState(null);

  const handleSelect = (letter) => {
    if (disabled) return;
    setSelectedLetter(letter);
    onAnswer(letter);
  };

  const options = [
    { letter: 'A', text: question.option_a },
    { letter: 'B', text: question.option_b },
    { letter: 'C', text: question.option_c },
    { letter: 'D', text: question.option_d },
  ];

  return (
    <div className="card relative">
      {isMixedMode && question.subject && (
        <div className="absolute top-4 right-4 bg-slate-700/60 text-slate-300 text-xs px-3 py-1 rounded-full font-medium flex items-center border border-slate-600">
          <span className="mr-1">{SUBJECT_ICONS[question.subject] || '📚'}</span>
          {question.subject}
        </div>
      )}
      
      <h3 className={`text-2xl font-serif mb-6 text-white leading-relaxed ${isMixedMode ? 'mt-6' : ''}`}>
        {question.question}
      </h3>
      <div className="grid grid-cols-1 gap-3">
        {options.map(({ letter, text }) => {
          const isSelected = selectedLetter === letter;
          return (
            <button
              key={letter}
              disabled={disabled}
              onClick={() => handleSelect(letter)}
              className={`flex items-center text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                isSelected
                  ? 'border-electric-blue bg-electric-blue/20 text-white'
                  : 'border-slate-700 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-700 text-slate-300'
              } ${disabled ? 'opacity-70 cursor-not-allowed transform-none' : 'hover:-translate-y-0.5'}`}
            >
              <span className={`flex items-center justify-center w-8 h-8 rounded-full mr-4 font-bold text-sm ${
                isSelected ? 'bg-electric-blue text-white' : 'bg-slate-700 text-slate-300'
              }`}>
                {letter}
              </span>
              <span className="text-lg">{text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
