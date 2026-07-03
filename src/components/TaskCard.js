// This is a presentational component (a "dumb" component).
// It focuses solely on UI and doesn't hold internal state. It relies entirely 
// on the props (like onToggle and onDelete) passed down from the parent.
export default function TaskCard({ id, title, done, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3">
        {/* The Toggle Checkbox */}
        <input 
          type="checkbox" 
          checked={done}
          onChange={() => onToggle(id)}
          className="w-5 h-5 cursor-pointer accent-blue-600"
        />
        
        {/* The Task Title */}
        <span className={done ? 'line-through text-gray-400' : 'text-gray-900 font-medium'}>
          {title}
        </span>
      </div>

      {/* The Delete Button */}
      <button 
        onClick={() => onDelete(id)}
        className="text-red-500 hover:text-red-700 text-sm font-semibold px-2 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}