export const DEFAULT_FILES = {
  "/App.js": `import React from 'react';

export default function App() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Welcome to Mini AI Studio</h1>
      <p className="mt-4 text-gray-600">Start by typing a prompt below to build your app.</p>
    </div>
  );
}`,
  "/styles.css": `@tailwind base;
@tailwind components;
@tailwind utilities;`
};

export const MOCK_APP_TEMPLATES: Record<string, Record<string, string>> = {
  "task manager": {
    "/App.js": `import React, { useState } from 'react';

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100 font-sans">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">My Tasks</h1>
      <div className="flex gap-2 mb-6">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="What needs to be done?"
        />
        <button
          onClick={addTask}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </div>
      <ul className="space-y-3">
        {tasks.map(task => (
          <li key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-blue-600" />
            <span className="text-gray-700 flex-1">{task.text}</span>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && (
        <p className="text-center text-gray-400 mt-8">No tasks yet. Add one above!</p>
      )}
    </div>
  );
}`
  }
};
