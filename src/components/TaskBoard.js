"use client"; // <-- THE BOUNDARY: Everything in this file and below runs on the Client.

import { useState, useEffect } from 'react'; 
import TaskList from './TaskList';
import TaskInput from './TaskInput';
import TaskStats from './TaskStats';

// --- THE COMMON ANCESTOR ---
// We "lifted state up" to this TaskBoard component. It now owns the state and 
// passes it down as props to its sibling children (TaskStats, TaskInput, TaskList).
export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [filter, setFilter] = useState('all'); 

  // --- LIFECYCLE METHODS (PERSISTENCE) ---
  useEffect(() => {
    const savedTasks = localStorage.getItem('my-manager-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks([
        { id: 't1', title: 'Buy milk', done: false },
        { id: 't2', title: 'Write tests', done: true },
        { id: 't3', title: 'Ship it', done: false }
      ]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('my-manager-tasks', JSON.stringify(tasks)); 
    }
  }, [tasks, isLoaded]);

  // --- STATE MUTATION LOGIC ---
  const handleAddTask = (newTaskTitle) => {
    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle,
      done: false
    };
    setTasks([newTask, ...tasks]); 
  };

  const handleToggle = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, done: !task.done } : task
    ));
  };

  const handleDelete = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // New handler for the TaskStats component
  const handleClearDone = () => {
    setTasks(tasks.filter(task => !task.done));
  };

  // --- DERIVED STATE ---
  // Calculating stats for the TaskStats sibling
  const completed = tasks.filter((t) => t.done).length;
  const active = tasks.length - completed;

  // Calculating the filtered view for the TaskList sibling
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.done; 
    if (filter === 'done') return task.done; 
    return true; 
  });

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
      
      <TaskInput onAdd={handleAddTask} />
      
      {/* FILTER CONTROLS */}
      <div className="flex gap-2 mb-6 bg-gray-50 p-1 rounded-lg border inline-flex">
        {['all', 'active', 'done'].map((f) => (
          <button 
            key={f}
            onClick={() => setFilter(f)} 
            className={`px-4 py-1 rounded-md text-sm font-medium transition-colors ${filter === f ? 'bg-white shadow-sm text-blue-700' : 'text-gray-500 hover:text-gray-900'}`}
          >
            {/* Capitalizes the first letter (e.g., 'all' -> 'All') */}
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Sibling 2: Reads the visible tasks and updates them via handlers */}
      <TaskList 
        tasks={filteredTasks} 
        onToggle={handleToggle} 
        onDelete={handleDelete} 
      />
    </div>
  );
}