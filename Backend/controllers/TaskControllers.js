const mongoose = require('mongoose');
const Task = require('../models/Task');

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.json(tasks);
    } catch (error) {
        console.error('Could not load tasks:', error.message);
        res.status(500).json({ message: 'Could not load tasks' });
    }
};

const getTask = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid task id' });
    }

    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.json(task);
    } catch (error) {
        console.error('Could not load task:', error.message);
        res.status(500).json({ message: 'Could not load task' });
    }
};

const createTask = async (req, res) => {
    const title = req.body && typeof req.body.title === 'string' ? req.body.title.trim() : '';
    const description = req.body && typeof req.body.description === 'string'
        ? req.body.description.trim()
        : '';

    if (!title) {
        return res.status(400).json({ message: 'Task title is required' });
    }

    try {
        const task = await Task.create({ title, description });
        res.status(201).json(task);
    } catch (error) {
        console.error('Could not create task:', error.message);
        res.status(500).json({ message: 'Could not create task' });
    }
};

const updateTask = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid task id' });
    }

    const updates = {};
    if (req.body && req.body.title !== undefined) {
        if (typeof req.body.title !== 'string' || !req.body.title.trim()) {
            return res.status(400).json({ message: 'Task title cannot be empty' });
        }
        updates.title = req.body.title.trim();
    }
    if (req.body && req.body.description !== undefined) {
        if (typeof req.body.description !== 'string') {
            return res.status(400).json({ message: 'Task description must be text' });
        }
        updates.description = req.body.description.trim();
    }
    if (req.body && req.body.completed !== undefined) {
        if (typeof req.body.completed !== 'boolean') {
            return res.status(400).json({ message: 'Task completed must be true or false' });
        }
        updates.completed = req.body.completed;
    }
    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ message: 'Provide a task field to update' });
    }

    try {
        const task = await Task.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true,
        });
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.json(task);
    } catch (error) {
        console.error('Could not update task:', error.message);
        res.status(500).json({ message: 'Could not update task' });
    }
};

const deleteTask = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid task id' });
    }

    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.json({ message: 'Task deleted' });
    } catch (error) {
        console.error('Could not delete task:', error.message);
        res.status(500).json({ message: 'Could not delete task' });
    }
};

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
};
