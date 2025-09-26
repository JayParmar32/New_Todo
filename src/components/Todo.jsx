import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Add or update task
  const handleAddTask = (value) => {
    if (value === "") return;

    if (editIndex !== null) {
      // Update existing task
      const updatedTasks = [...tasks];
      updatedTasks[editIndex].value = value;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      // Add new task
      const isIncluded = tasks.find((task) => task.value === value);
      if (isIncluded) return;

      setTasks([...tasks, { value }]);
    }
  };

  const handleEditTask = (index) => {
    setEditIndex(index);
  };

  const handleRemoveTask = (index) => {
    const filtered = tasks.filter((_, i) => i !== index);
    setTasks(filtered);
    if (editIndex === index) setEditIndex(null);
  };

  const clearAllTasks = () => setTasks([]);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-black p-4">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-6 space-y-6">
        <header className="text-center">
          <h1 className="text-4xl font-bold text-gray-800">Todo List</h1>
        </header>

        <TodoInput
          onAddTask={handleAddTask}
          editTask={editIndex !== null ? tasks[editIndex] : null}
        />

        <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
          {tasks.map((task, index) => (
            <TodoItem
              key={index}
              index={index}
              value={task.value}
              onEdit={handleEditTask}
              onRemove={handleRemoveTask}
            />
          ))}
        </div>

        {tasks.length > 0 && (
          <div className="text-center mt-4">
            <button
              onClick={clearAllTasks}
              className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300"
            >
              Clear All
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Todo;
