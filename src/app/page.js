import TaskList from '@/components/TaskList';

export default function HomePage() {
  // We are creating a temporary array of data here
  const myTasks = [
    { id: 't1', title: 'Buy milk', done: false },
    { id: 't2', title: 'Write tests', done: true },
    { id: 't3', title: 'Ship it', done: false }
  ];

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>
      {/* Passing our task data as a 'prop'.
// This follows the 'one-way data flow' principle where parents 
// pass data down to children, keeping the data source centralized.*/}
      <TaskList tasks={myTasks} />
    </main>
  );
}