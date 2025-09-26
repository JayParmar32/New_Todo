import { useState, useRef, useEffect } from "react";

const TodoInput = ({ onAddTask, editTask }) => {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (editTask) {
      setInputValue(editTask.value);
      inputRef.current.focus();
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    onAddTask(inputValue.trim());
    setInputValue("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-xl mx-auto my-4"
    >
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter your task..."
        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700 text-lg transition-all duration-200"
      />
      <button
        type="submit"
        className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 text-white ${
          editTask
            ? "bg-green-500 hover:bg-green-600"
            : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {editTask ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default TodoInput;
