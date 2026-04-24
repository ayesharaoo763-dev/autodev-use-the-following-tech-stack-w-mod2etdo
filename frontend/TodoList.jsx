import React, { useState, useEffect } from 'react';
import axios from 'axios';

function TodoList({ tasks }) {
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('low');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('/api/tasks', { task: newTask, priority, dueDate });
      setNewTask('');
      setPriority('low');
      setDueDate('');
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await axios.delete(`/api/tasks/${taskId}`);
    } catch (error) {
      console.error(error);
    }
  };

  const handleToggleCompleted = async (taskId) => {
    try {
      await axios.patch(`/api/tasks/${taskId}`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Task:
          <input type="text" value={newTask} onChange={(event) => setNewTask(event.target.value)} />
        </label>
        <br />
        <label>
          Priority:
          <select value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
        <br />
        <label>
          Due Date:
          <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
        </label>
        <br />
        <button type="submit">Add Task</button>
      </form>
      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            <input type="checkbox" checked={task.completed} onChange={() => handleToggleCompleted(task._id)} />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.task}</span>
            <button onClick={() => handleDelete(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;