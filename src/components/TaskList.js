// ══════════════════════════════════════════════════════════════════════════
// COMPONENT: TaskList
// PURPOSE: Iterates over the provided array to render individual item cards.
//          Acts as a structural container passing data and callbacks downward.
// TYPE: Client Component ('use client')
// PROPS:
//   - tasks: Array of task objects to be rendered.
//   - onToggle / onDelete: Callback functions passed from the parent (TaskBoard) 
//                          to be routed to individual TaskCards.
// ══════════════════════════════════════════════════════════════════════════
"use client";
import TaskCard from './TaskCard';

// --- PRESENTATIONAL / CONTAINER COMPONENT ---
// TaskList does not own the 'tasks' state. It simply receives the filtered array 
// and maps over it, delegating the actual UI rendering of each item to TaskCard.
export default function TaskList({ tasks, onToggle, onDelete }) {
  
  // CONDITIONAL RENDERING: Empty State
  // If the array is empty (either no tasks exist, or the filter hid them all),
  // we render a completely different UI block to improve user experience.
  if (tasks.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500 py-12">
        <span className="text-4xl mb-3">☕</span>
        <p>Your queue is clear.</p>
      </div>
    );
  }

  return (
    // LAYOUT DECISION: Using a responsive CSS grid instead of a standard list stack 
    // to meet the custom visual design requirement.
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-max">
      
      {/* REACT RECONCILIATION & LIST RENDERING:
        We use .map() to transform our array of data objects into an array of JSX elements.
      */}
      {tasks.map(task => (
        <TaskCard 
          // THE KEY PROP: Absolutely critical for React's virtual DOM.
          // It gives React a stable, unique identity for each element so it knows exactly 
          // which items are added, changed, or removed without re-rendering the whole list.
          key={task.id} 
          
          // DESTRUCTURING DATA: Passing individual properties down to match 
          // what the TaskCard component expects in its arguments.
          id={task.id}
          title={task.title}
          done={task.done}
          
          // PROP DRILLING: Passing the mutation callbacks one level deeper 
          // so the buttons inside TaskCard can communicate back to TaskBoard.
          onToggle={onToggle} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}