import TaskCard from './TaskCard';

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p className="text-gray-400 p-4 text-center">All caught up! No tasks left.</p>;
  }

  return (
    <ul className="divide-y border rounded-lg overflow-hidden bg-white shadow-sm">
      {/* Using .map() to transform our data array into JSX components.
          We provide a unique 'key' prop so React can efficiently track, 
          reorder, or remove specific tasks without re-rendering the entire list.
      */}
      {tasks.map((task) => (          
        <li key={task.id}>
          <TaskCard 
            id={task.id}
            title={task.title} 
            done={task.done} 
            // Passing the functions down one more level to the actual buttons
            onToggle={onToggle}
            onDelete={onDelete}
          />
        </li>
      ))}
    </ul>
  );
}