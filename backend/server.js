const express = require('express');
const app = express();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

mongoose.connect('mongodb://localhost:27017/todo-app', { useNewUrlParser: true, useUnifiedTopology: true });

const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const taskSchema = new mongoose.Schema({
  task: String,
  priority: String,
  dueDate: Date,
  completed: Boolean
});

const User = mongoose.model('User', userSchema);
const Task = mongoose.model('Task', taskSchema);

app.use(express.json());

app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashedPassword });
  try {
    await user.save();
    res.json({ message: 'User created successfully' });
  } catch (error) {
    res.status(400).json({ message: 'User already exists' });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }
  const token = jwt.sign({ userId: user._id }, 'secretkey', { expiresIn: '1h' });
  res.json({ token });
});

app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find().exec();
  res.json(tasks);
});

app.post('/api/tasks', async (req, res) => {
  const { task, priority, dueDate } = req.body;
  const newTask = new Task({ task, priority, dueDate, completed: false });
  try {
    await newTask.save();
    res.json({ message: 'Task created successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Task already exists' });
  }
});

app.delete('/api/tasks/:id', async (req, res) => {
  const taskId = req.params.id;
  try {
    await Task.findByIdAndDelete(taskId);
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(404).json({ message: 'Task not found' });
  }
});

app.patch('/api/tasks/:id', async (req, res) => {
  const taskId = req.params.id;
  try {
    const task = await Task.findById(taskId);
    task.completed = !task.completed;
    await task.save();
    res.json({ message: 'Task updated successfully' });
  } catch (error) {
    res.status(404).json({ message: 'Task not found' });
  }
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});