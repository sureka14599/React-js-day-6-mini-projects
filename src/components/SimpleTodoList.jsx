import React, { useState } from 'react';

function SimpleTodoList() {
  const [tasks, setTasks] = useState(["Initial Task 1", "Initial Task 2"]);
  const [newTaskText, setNewTaskText] = useState('');

  const handleInputChange = (event) => {
    setNewTaskText(event.target.value);
  };

  const addTask = () => {
    if (newTaskText.trim() !== '') {
      setTasks([...tasks, newTaskText.trim()]);
      setNewTaskText(''); 
    }
  };

  const removeLastTask = () => {
    if (tasks.length > 0) {
      setTasks(tasks.slice(0, -1));
    }
  };

  return (
    <div>
      <h3>Simple To-Do List</h3>
      
      {/* Input and Add Button */}
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          value={newTaskText}
          onChange={handleInputChange}
          placeholder="Enter new task"
          style={{ padding: '8px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button 
          onClick={addTask}
          style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Add Task
        </button>
      </div>

      {/* Remove Button */}
      <button 
        onClick={removeLastTask} 
        disabled={tasks.length === 0}
        style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '15px' }}
      >
        Remove Last Task
      </button>

      {/* Task List Rendering */}
      {tasks.length > 0 ? (
        <ul>
          {tasks.map((task, index) => (
            <li key={index} style={{ padding: '5px 0' }}>{task}</li>
          ))}
        </ul>
      ) : (
        <p style={{ fontStyle: 'italic', color: 'gray' }}>No tasks currently!</p>
      )}
    </div>
  );
}

export default SimpleTodoList;