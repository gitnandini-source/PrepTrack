const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/preptrack')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB Error:', err.message));

const Task = mongoose.model('Task', new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'] },
  category: { type: String, required: true, enum: ['Aptitude','Coding','Technical','Interview'] },
  done: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
}));

app.post('/api/tasks', async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !category) return res.status(400).json({ error: 'Title and category are required' });
    const task = await Task.create({ title, category });
    res.status(201).json(task);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.get('/api/tasks', async (req, res) => {
  try { const tasks = await Task.find(); res.json(tasks); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.get('/', (req, res) => res.send('PrepTrack Backend is Running!'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Server running on http://localhost:' + PORT));