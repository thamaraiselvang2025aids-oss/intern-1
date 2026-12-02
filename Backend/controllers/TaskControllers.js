const Task = require('../models/Task');

const taskScope = (user) => user.role === 'Admin' ? {} : { owner: user.id };

// 1. CREATE TASK (POST)
const createTask = async (req, res, next) => {
    try {
        const { title, description, completed } = req.body;

        const task = await Task.create({
            owner: req.user.id,
            title,
            description,
            completed,
        });

        res.status(201).json({
            msg: "Task created successfully",
            data: task
        });

    } catch (error) {
        next(error); // Pass the error to the error handling middleware 
    }
};


// 2. GET ALL TASKS (GET)
const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find(taskScope(req.user));

        res.status(200).json({ data: tasks });

    } catch (error) {
        next(error)
    }
};


// 3. GET TASK BY ID (GET)
const getTask = async (req, res, next) => {
    try {
        const task = await Task.findOne({ _id: req.params.id, ...taskScope(req.user) });

        if (!task) {
            return res.status(404).json({
                msg: "No task matching ID"
            });
        }

        res.status(200).json({ data: task });

    } catch (error) {
        next(error)
    }
};


// 4. UPDATE TASK (PUT)
const updateTask = async (req, res, next) => {
    try {
        const updates = {};
        for (const field of ['title', 'description', 'completed']) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, ...taskScope(req.user) },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                msg: "No task matching ID"
            });
        }

        res.status(200).json({
            msg: "Task updated successfully",
            data: task
        });

    } catch (error) {
        next(error)
    }
};


// 5. DELETE TASK BY ID (DELETE)
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, ...taskScope(req.user) });

        if (!task) {
            return res.status(404).json({
                msg: "No task matching ID"
            });
        }

        res.status(200).json({
            msg: "Task deleted successfully",
            data: task
        });

    } catch (error) {
        next(error)
    }
};


// EXPORT ALL FUNCTIONS
module.exports = {
    createTask,
    getTasks,
    getTask,
    updateTask,
    deleteTask
};