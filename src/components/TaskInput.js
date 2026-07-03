"use client";

import { useState } from 'react';

// This is a "Controlled Component". It uses local state to track exactly 
// what the user is typing in real-time before they hit submit.
export default function TaskInput({ onAdd }) {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing when you press Enter
    
    // Don't allow empty tasks
    if (inputText.trim().length === 0) return; 
    
    // Pass the typed text up to the parent (HomePage)
    onAdd(inputText); 
    
    // Clear the input box after submitting
    setInputText(''); 
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input 
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button 
        type="submit"
        className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Add
      </button>
    </form>
  );
}