import TaskCard from './TaskCard';

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p className="text-gray-400 p-4">No tasks yet!</p>;
  }

  return (
    <ul className="divide-y">
      {tasks.map((task) => (  
        // React uses the unique 'key' to identify which specific DOM elements changed, 
        // were added, or were removed. Without it, React's reconciliation algorithm 
        // might re-render the entire list or accidentally mutate/delete the wrong item 
        // if the array order changes.        
        <li key={task.id}>
          <TaskCard title={task.title} done={task.done} />
        </li>
      ))}
    </ul>
  );
}