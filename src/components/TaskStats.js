// ══════════════════════════════════════════════════════════════════════════
// COMPONENT: TaskStats
// PURPOSE: Displays derived data counts and mass-deletion trigger.
// TYPE: Client Component ('use client')
// ══════════════════════════════════════════════════════════════════════════
"use client";

// --- PRESENTATIONAL COMPONENT ---
// This component does not manage its own state. It simply receives data (props) 
// from its common ancestor (TaskBoard) and displays it.
export default function TaskStats({ total, completed, active, onClearCompleted }) {
  
  // If there are no tasks at all, we can hide the stats bar to keep the UI clean
  // (We return a subtle placeholder here to maintain the grid structure in the new layout)
  if (total === 0) return <p className="text-slate-500 text-sm italic">No tasks yet. Start planning!</p>;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white">{active}</span>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">Active</span>
        </div>
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-violet-400">{completed}</span>
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wide">Done</span>
        </div>
      </div>
      
      {completed > 0 && (
        <button 
          onClick={onClearCompleted}
          className="text-xs text-rose-400 hover:text-rose-300 font-semibold transition-colors flex items-center justify-center py-2 border border-rose-400/20 bg-rose-400/10 rounded-lg hover:bg-rose-400/20"
        >
          Clear {completed} completed
        </button>
      )}
    </div>
  );
}