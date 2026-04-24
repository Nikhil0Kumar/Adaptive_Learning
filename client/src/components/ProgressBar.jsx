export default function ProgressBar({ correct, total }) {
  const accuracy = total > 0 ? (correct / total) * 100 : 0;
  
  let colorClass = 'bg-slate-600';
  if (total > 0) {
    if (accuracy >= 70) colorClass = 'bg-green-500';
    else if (accuracy >= 40) colorClass = 'bg-yellow-500';
    else colorClass = 'bg-red-500';
  }

  return (
    <div className="mb-8 w-full">
      <div className="flex justify-between text-sm text-slate-400 mb-2 font-medium">
        <span>Accuracy</span>
        <span>{correct}/{total} correct ({Math.round(accuracy)}%)</span>
      </div>
      <div className="h-2.5 w-full bg-slate-700 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colorClass} transition-all duration-500 ease-out`}
          style={{ width: `${total > 0 ? accuracy : 0}%` }}
        ></div>
      </div>
    </div>
  );
}
