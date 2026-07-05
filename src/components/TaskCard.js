// ══════════════════════════════════════════════════════════════════════════
// COMPONENT: TaskCard
// PURPOSE: Displays a single task item. Receives data from TaskList and 
//          triggers callback functions to update state in TaskBoard.
// TYPE: Client Component ('use client') - requires interactivity for buttons.
// PROPS: 
//   - id: Unique string identifier for the task.
//   - title: The text description of the task.
//   - done: Boolean tracking completion status.
//   - onToggle / onDelete: Callback functions passed down from TaskBoard.
// ══════════════════════════════════════════════════════════════════════════
"use client";

export default function TaskCard({ id, title, done, onToggle, onDelete }) {
  
  // ── CONDITIONAL RENDERING ────────────────────────────────────────────────
  // We dynamically assign Tailwind classes based on the 'done' boolean.
  // This visually signals to the user which tasks are completed (faded, crossed out) 
  // without needing separate components for active vs. completed tasks.
  const cardStyle = done 
    ? 'bg-slate-950 border-slate-800 opacity-60' 
    : 'bg-slate-900 border-slate-700 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/5';

  const textStyle = done 
    ? 'line-through text-slate-600' 
    : 'text-slate-200 font-medium';

  return (
    <div className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between min-h-[120px] group ${cardStyle}`}>
      <span className={`break-words leading-relaxed mb-4 ${textStyle}`}>
        {title}
      </span>

      <div className="flex gap-2 justify-end mt-auto opacity-0 group-hover:opacity-100 transition-opacity">
        {/* CALLBACK PROPS IN ACTION: 
            This component does not own the 'tasks' state, so it cannot change 'done' itself.
            Instead, it fires 'onToggle' and passes THIS specific task's 'id' UP to TaskBoard.
            TaskBoard then uses that ID to map over the array and update the true state. */}
        <button 
          onClick={() => onToggle(id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${done ? 'bg-slate-800 text-slate-400 hover:bg-slate-700' : 'bg-violet-500/20 text-violet-300 hover:bg-violet-500 hover:text-white'}`}
        >
          {done ? 'Undo' : 'Complete'}
        </button>

        {/* Similarly, this fires the onDelete callback upward so TaskBoard can filter the array. */}
        <button 
          onClick={() => onDelete(id)}
          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}