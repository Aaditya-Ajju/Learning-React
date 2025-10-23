import React, { useState } from 'react';
import './Task.css';

function Task() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All"); 

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
      setTask("");
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleCompleted = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Completed") return t.completed;
    if (filter === "Pending") return !t.completed;
  });

  return (
    <div className="task-container">
      <h1 className="task-title">My Todo List</h1>

      <div className="input-container">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter your task"
          className="task-input"
        />
        <button onClick={addTask} className="add-btn">Add Task</button>
      </div>

      <div className="filter-buttons">
        <button onClick={() => setFilter("All")} className={filter==="All"?"active":""}>All</button>
        <button onClick={() => setFilter("Completed")} className={filter==="Completed"?"active":""}>Completed</button>
        <button onClick={() => setFilter("Pending")} className={filter==="Pending"?"active":""}>Pending</button>
      </div>

      <ul className="task-list">
        {filteredTasks.map((t) => (
          <li key={t.id} className="task-item">
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggleCompleted(t.id)}
            />
            <span className={t.completed ? "completed" : ""}>{t.text}</span>
            <button onClick={() => deleteTask(t.id)} className="delete-btn">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Task;
