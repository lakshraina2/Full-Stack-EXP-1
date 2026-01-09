import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = () => {
    if (inputValue.trim() !== '') {
      setTasks([...tasks, { id: Date.now(), text: inputValue }]);
      setInputValue('');
    }
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1>To-Do List</h1>
        
        <div className="input-container">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="task-input"
          />
          <button onClick={handleAddTask} className="add-button">
            Add
          </button>
        </div>

        <ul className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-message">No tasks yet. Add one to get started!</p>
          ) : (
            tasks.map(task => (
              <li key={task.id} className="task-item">
                <span className="task-text">{task.text}</span>
                <button 
                  onClick={() => handleDeleteTask(task.id)} 
                  className="delete-button"
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="task-counter">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </div>
      </div>
    </div>
  );
}

export default App;

