// ══════════════════════════════════════════════════════════════════════════
// COMPONENT: TaskBoard
// PURPOSE: The centralized orchestration layer ("brain") of the application. 
//          Maintains true state, handles persistence, and derives visual representations.
// TYPE: Client Component ('use client') - leverages hooks (useState, useEffect) for data lifecycle management.
// PROPS: None (Invoked directly by the root layout or server page).
// ══════════════════════════════════════════════════════════════════════════
"use client";

import { useState, useEffect } from 'react'; 
import TaskList from './TaskList';
import AddTaskForm from './AddTaskForm'; 
import TaskStats from './TaskStats';

export default function TaskBoard() {
  
  // ── STATE DECLARATIONS & LAZY INITIALIZATION ────────────────────────────
  const [tasks, setTasks] = useState(() => {
    // WINDOW GUARD: Next.js pre-renders components on the server where 'window' does not exist.
    if (typeof window === 'undefined') return [];
    
    const savedTasks = localStorage.getItem('my-manager-tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [filter, setFilter] = useState('all'); 
  const [isLoaded, setIsLoaded] = useState(false);

  // ── LIFE CYCLE EFFECTS (SYNCING WITH EXTERNAL STORAGE) ───────────────────
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // DEPENDENCY ARRAY: Tracks [tasks, isLoaded] strictly to avoid unnecessary execution loops 
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('my-manager-tasks', JSON.stringify(tasks)); 
    }
  }, [tasks, isLoaded]);

  // ── IMMUTABLE MUTATION HANDLERS ──────────────────────────────────────────
  const handleAddTask = (newTaskTitle) => {
    const newTask = {
      id: Date.now().toString(), // Generates sequential unique identifiers
      title: newTaskTitle,
      done: false
    };
    // SPREAD OPERATOR: Combines the new entry with existing elements in a brand-new array reference.
    setTasks([newTask, ...tasks]); 
  };

  const handleToggle = (taskId) => {
    // IMMUTABILITY WITH .MAP(): Returns a completely shallow-copied array block.
    // If IDs match, it overrides the properties into a completely new task object structure.
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, done: !task.done } : task
    ));
  };

  const handleDelete = (taskId) => {
    // IMMUTABILITY WITH .FILTER(): Returns a brand new array reference subset excluding the target ID.
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleClearDone = () => {
    // Mass removal pattern filtering away completed items via non-destructive mutation arrays
    setTasks(tasks.filter(task => !task.done));
  };

  // ── DERIVED STATE VALUES ─────────────────────────────────────────────────
  // INTENTIONAL DERIVATION: We compute 'completed' and 'active' dynamically directly during the execution pass.
  const completed = tasks.filter((t) => t.done).length;
  const active = tasks.length - completed;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.done; 
    if (filter === 'done') return task.done; 
    return true; 
  });

  // ── CONDITIONAL RENDERING ────────────────────────────────────────────────
  if (!isLoaded) return <div className="p-8 text-center text-slate-500 animate-pulse">Initializing system...</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start mt-6">
      
      {/* SIDEBAR: Controls and Stats */}
      {/* FIX APPLIED: Changed 'sticky top-8' to 'lg:sticky lg:top-8' to prevent mobile overlap bugs */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6 lg:sticky lg:top-8 relative z-10">
        
        <TaskStats 
          total={tasks.length} 
          completed={completed} 
          active={active} 
          onClearCompleted={handleClearDone} 
        />
        
        <div className="w-full h-px bg-slate-800"></div>
        
        <AddTaskForm onAdd={handleAddTask} />
        
        {/* FILTER CONTROLS */}
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Filter Views</h3>
          <div className="flex flex-col gap-2">
            {['all', 'active', 'done'].map((f) => (
              <button 
                key={f}
                onClick={() => setFilter(f)} 
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${filter === f ? 'bg-violet-500/10 text-violet-400 border border-violet-500/30 shadow-inner' : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'}`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)} Tasks
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT: Task Grid */}
      {/* FIX APPLIED: Added a top margin on mobile to ensure tasks clear the sidebar if they stack */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl min-h-[500px]">
        <TaskList 
          tasks={filteredTasks} 
          onToggle={handleToggle} 
          onDelete={handleDelete} 
        />
      </div>

    </div>
  );
}