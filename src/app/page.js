import TaskBoard from '@/components/TaskBoard';

// --- SERVER COMPONENT BOUNDARY ---
// Notice there is NO "use client" at the top of this file! 
// This page runs purely on the server. It ships zero JavaScript bundle size 
// for its own code, delegating all interactivity to the <TaskBoard /> Client Component.
export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center text-gray-900">Task Manager</h1>
      
      {/* This is where the Client boundary begins. 
        TaskBoard handles all the state, local storage, and user interactions.
      */}
      <TaskBoard />
    </main>
  );
}