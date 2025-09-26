import React from "react";

const TodoItem = ({ index, value, onEdit, onRemove }) => {
  return (
    <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
      <span className="text-gray-800 text-lg font-medium break-words">{value}</span>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(index)}
          className="px-4 py-1 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors duration-300"
        >
          Update
        </button>
        <button
          onClick={() => onRemove(index)}
          className="px-4 py-1 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors duration-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
