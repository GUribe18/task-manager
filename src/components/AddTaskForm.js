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
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input 
        type="text"
        // CONTROLLED INPUT: The UI element value is completely bound to our React state loop.
        value={title} 
        // EVENT LISTENER: Syncs the user's keystrokes directly back into state in real-time.
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..." 
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
      />
      <button 
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        Add Task
      </button>
    </form>
  );
}