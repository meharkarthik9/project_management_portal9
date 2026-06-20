const Task = require('../models/taskModel');

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.getAll();
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to retrieve tasks due to database error.' });
  }
};

exports.addTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Task Title is required.' });
    }
    if (!description || typeof description !== 'string' || description.trim().length < 20) {
      return res.status(400).json({ error: 'Description must be at least 20 characters long.' });
    }

    const allowedStatuses = ['Pending', 'In Progress', 'Completed'];
    const taskStatus = status || 'Pending';
    if (!allowedStatuses.includes(taskStatus)) {
      return res.status(400).json({ error: 'Status must be either Pending, In Progress, or Completed.' });
    }

    const newTask = await Task.create({
      title: title.trim(),
      description: description.trim(),
      status: taskStatus
    });

    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error adding task:', error);
    res.status(500).json({ error: 'Failed to create task due to database error.' });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ['Pending', 'In Progress', 'Completed'];
    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({ error: 'A valid status is required (Pending, In Progress, or Completed).' });
    }

    const task = await Task.getById(id);
    if (!task) {
      return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    const updatedTask = await Task.updateStatus(id, status);
    res.status(200).json({
      message: 'Task status updated successfully',
      task: updatedTask
    });
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).json({ error: 'Failed to update task status due to database error.' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.getById(id);
    if (!task) {
      return res.status(404).json({ error: `Task with ID ${id} not found.` });
    }

    await Task.delete(id);
    res.status(200).json({ message: 'Task deleted successfully', id });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task due to database error.' });
  }
};
