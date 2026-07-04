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
  // LAZY INITIALIZER: We pass an anonymous function to useState so this calculation 
  // only runs once when the component initially mounts, rather than on every single re-render.
  const [tasks, setTasks] = useState(() => {
    // WINDOW GUARD: Next.js pre-renders components on the server where 'window' does not exist.
    // Checking if window is undefined prevents the server from crashing during SSR compilation.
    if (typeof window === 'undefined') return [];
    
    const savedTasks = localStorage.getItem('my-manager-tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Independent UI filter tracking state. Kept separate from tasks because changes 
  // to the filter view should never alter the underlying master collection.
  const [filter, setFilter] = useState('all'); 
  const [isLoaded, setIsLoaded] = useState(false);

  // ── LIFE CYCLE EFFECTS (SYNCING WITH EXTERNAL STORAGE) ───────────────────
  // Mount Effect: Sets client flags safely once hydration completes, avoiding server UI mismatch warnings.
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Update Effect: Synchronizes our React state changes to the browser's localStorage.
  // DEPENDENCY ARRAY: Tracks [tasks, isLoaded] strictly to avoid unnecessary execution loops 
  // when independent UI filter adjustments trigger a re-render.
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
    // Direct mutation (.push()) is forbidden because React tracks object references to trigger tree updates.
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
    // Never modifies the original tasks state vector directly.
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleClearDone = () => {
    // Mass removal pattern filtering away completed items via non-destructive mutation arrays
    setTasks(tasks.filter(task => !task.done));
  };

  // ── DERIVED STATE VALUES ─────────────────────────────────────────────────
  // INTENTIONAL DERIVATION: We compute 'completed' and 'active' dynamically directly during the execution 
  // path of the render pass. We do NOT store these in separate useState parameters because doing so 
  // would create multiple sources of truth and lead to desync bugs.
  const completed = tasks.filter((t) => t.done).length;
  const active = tasks.length - completed;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.done; 
    if (filter === 'done') return task.done; 
    return true; 
  });

  // ── CONDITIONAL RENDERING ────────────────────────────────────────────────
  // Hydration guard: Only renders the UI once the client has successfully loaded the localStorage data.
  if (!isLoaded) return <div className="p-8 text-center text-gray-500">Loading your tasks...</div>;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md border mt-6">
      
      {/* Sibling 1: Reads counts and can clear completed */}
      <TaskStats 
        total={tasks.length} 
        completed={completed} 
        active={active} 
        onClearCompleted={handleClearDone} 
      />
      
      {/* Sibling 2: Handles data entry, passing input UP via onAdd callback */}
      <AddTaskForm onAdd={handleAddTask} />
      
      {/* FILTER CONTROLS */}
      <div className="flex gap-2 mb-6 bg-gray-50 p-1 rounded-lg border inline-flex">
        {['all', 'active', 'done'].map((f) => (
          <button 
            key={f}
            onClick={() => setFilter(f)} 
            className={`px-4 py-1 rounded-md text-sm font-medium transition-colors ${filter === f ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-900'}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Sibling 3: Reads the visible tasks array and passes interaction callbacks DOWN */}
      <TaskList 
        tasks={filteredTasks} 
        onToggle={handleToggle} 
        onDelete={handleDelete} 
      />
    </div>
  );
}