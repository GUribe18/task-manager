import TaskBoard from '@/components/TaskBoard';

// ══════════════════════════════════════════════════════════════════════════
// COMPONENT: HomePage
// PURPOSE: The root server component that sets the global layout and theme background.
// TYPE: Server Component (No 'use client' directive).
// ══════════════════════════════════════════════════════════════════════════
export default function HomePage() {
  return (
    // Changed to a deep slate background with light text for true Dark Mode
    <main className="min-h-screen bg-slate-950 text-slate-200 p-8 font-sans selection:bg-violet-500/30">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight mb-8 text-white">
          Task<span className="text-violet-500">Manager</span>
        </h1>
        <TaskBoard />
      </div>
    </main>
  );
}