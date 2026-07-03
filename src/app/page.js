"use client"; // This tells Next.js we need browser interactivity!

import { useState } from 'react';
import TaskList from '@/components/TaskList';
import TaskInput from '@/components/TaskInput'; // <-- 1. Imported our new input component

export default function HomePage() {
  // 1. STATE: This replaces our static array. React now "watches" this data.
  const [tasks, setTasks] = useState([
    { id: 't1', title: 'Buy milk', done: false },
    { id: 't2', title: 'Write tests', done: true },
    { id: 't3', title: 'Ship it', done: false }
  ]);

  // 4. ADD LOGIC: Creates a brand new task object and puts it at the top of the list
  const handleAddTask = (newTaskTitle) => {
    const newTask = {
      id: Date.now().toString(), // Creates a unique ID based on the current time
      title: newTaskTitle,
      done: false
    };
    
    // We use the "spread operator" (...) to keep the old tasks and add the new one first.
    // This follows a core React rule: never mutate state directly, always pass a fresh array.
    setTasks([newTask, ...tasks]); 
  };

  // 2. TOGGLE LOGIC: Finds the task clicked and flips its 'done' status
  const handleToggle = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, done: !task.done } : task
    ));
  };

  // 3. DELETE LOGIC: Filters out the task that was clicked
  const handleDelete = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <main className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Task Manager</h1>
      
      {/* 2. Our new Input Form. We pass the handleAddTask function down as a prop 
          so the child component can send text data back up to this parent component. 
      */}
      <TaskInput onAdd={handleAddTask} />
      
      {/* Passing data AND functions as props. 
          This follows 'one-way data flow'—the parent (HomePage) manages the 
          state and passes both the data and the ability to change it down to children. 
      */}
      <TaskList 
        tasks={tasks} 
        onToggle={handleToggle} 
        onDelete={handleDelete} 
      />
    </main>
  );
}