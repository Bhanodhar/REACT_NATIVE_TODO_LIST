const TaskModel = require('../models/Task');

// Controller handlers for tasks API
const getTasks = (req, res) => {
  const { status, search } = req.query;
  try {
    const tasks = TaskModel.getAllTasks({ status, search });
    res.json(tasks);
  } catch (err) {
    console.error('getTasks error:', err);
    res.status(500).json({ error: 'Failed to get tasks' });
  }
};

const createTask = (req, res) => {
  const { title = '', description = '' } = req.body || {};
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  try {
    const task = TaskModel.createTask(title, description);
    res.status(201).json(task);
  } catch (err) {
    console.error('createTask error:', err);
    res.status(500).json({ error: 'Failed to create task' });
  }
};

const updateTaskStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body || {};

  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  try {
    const task = TaskModel.updateTaskStatus(id, status);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    console.error('updateTaskStatus error:', err);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTaskStatus,
};