// This is a presentational component (a "dumb" component)
// that focuses solely on how a task looks. 
// It receives data via props and doesn't hold any internal state of its own.
export default function TaskCard({ title, done }) {
  return (
    <div className="flex items-center gap-2 p-3 border-b">
      <span
        className={done ? 'line-through text-gray-400' : 'text-gray-900'}
      >
        {title}
      </span>
      {done && <span className="text-green-600 text-xs font-bold">Done</span>}
    </div>
  );
}