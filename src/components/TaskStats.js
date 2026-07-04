"use client";

// --- PRESENTATIONAL COMPONENT ---
// This component does not manage its own state. It simply receives data (props) 
// from its common ancestor (TaskBoard) and displays it.
export default function TaskStats({ total, completed, active, onClearCompleted }) {
  // If there are no tasks at all, we can hide the stats bar to keep the UI clean
  if (total === 0) return null;

  return (
    <div className="bg-gray-100 p-4 rounded-lg mb-6 flex justify-between items-center shadow-sm">
      <div>
        <p className="text-sm font-medium text-gray-700">
          {active} tasks remaining | {completed} completed
        </p>
      </div>
      <button 
        onClick={onClearCompleted}
        className="text-sm text-red-500 hover:text-red-700 font-semibold transition-colors"
      >
        Clear completed
      </button>
    </div>
  );
}