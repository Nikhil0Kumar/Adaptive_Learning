import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';

// REQUIRED: Must register before any chart renders
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Title);

export default function Analytics({ difficultyHistory }) {
  const labels = difficultyHistory.map(d => `Q${d.question_number}`);
  const data = {
    labels,
    datasets: [{
      label: 'Difficulty Level',
      data: difficultyHistory.map(d => d.difficulty_at_time),
      borderColor: '#3b82f6',
      backgroundColor: difficultyHistory.map(d => d.is_correct ? '#22c55e' : '#ef4444'),
      pointBackgroundColor: difficultyHistory.map(d => d.is_correct ? '#22c55e' : '#ef4444'),
      pointRadius: 6,
      tension: 0.3
    }]
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { 
        min: 0.5, 
        max: 3.5, 
        ticks: { 
          stepSize: 1,
          callback: v => ({ 1: 'Easy', 2: 'Medium', 3: 'Hard' }[v] || ''),
          color: '#94a3b8'
        },
        grid: {
          color: '#334155'
        }
      },
      x: {
        ticks: { color: '#94a3b8' },
        grid: { display: false }
      }
    },
    plugins: { 
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => {
            const index = context.dataIndex;
            const isCorrect = difficultyHistory[index].is_correct;
            return ` ${isCorrect ? 'Correct' : 'Wrong'}`;
          }
        }
      }
    }
  };
  return <Line data={data} options={options} />;
}
