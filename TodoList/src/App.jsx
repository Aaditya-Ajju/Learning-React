import React from 'react';
import './App.css'; 
import Task from './Task';

function App() {
  return (
    <div className="app-container">
      <h1 className="title">Welcome to Todo List</h1>
      <Task />
    </div>
  );
}

export default App;
