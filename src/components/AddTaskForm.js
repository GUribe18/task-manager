// ══════════════════════════════════════════════════════════════════════════
// COMPONENT: AddTaskForm
// PURPOSE: A controlled form that captures user text input to create a new task.
// TYPE: Client Component ('use client') - handles interactive form submission events.
// PROPS: 
//   - onAdd: (function) Callback passed from TaskBoard to stream new task data upward.
// ══════════════════════════════════════════════════════════════════════════
"use client";

import { useState } from 'react';

export default function AddTaskForm({ onAdd }) {
  // Local state is sufficient here because no other sibling component cares about 
  // what the user is typing *before* they click submit.
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    // PREVENT DEFAULT: Stops the native browser behavior of reloading the entire web page 
    // on form submission. This allows React to process the submission completely in-memory.
    e.preventDefault(); 
    
    // INPUT VALIDATION: Rejects empty or whitespace-only strings to prevent blank tasks
    if (!title.trim()) return; 
    
    // CALLBACK TRIGGER: Streams the validated title string up to the state owner (TaskBoard)
    onAdd(title.trim()); 
    
    // STATE RESET: Wipes the input text clean so it is ready for the next task
    setTitle(''); 
  };

  return (
    // Form submission handles both button clicks and pressing 'Enter' automatically (Accessibility best practice)
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input 
        type="text"
        // CONTROLLED INPUT: The UI element value is completely bound to our React state loop.
        value={title} 
        // EVENT LISTENER: Syncs the user's keystrokes directly back into state in real-time.
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?" 
        className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-slate-100 placeholder-slate-600 transition-all"
      />
      <button 
        type="submit"
        className="w-full px-4 py-3 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-500 active:scale-[0.98] transition-all shadow-lg shadow-violet-500/20"
      >
        Add Task
      </button>
    </form>
  );
}