const Task = require('../models/Task');

// 1. CREATE TASK (POST)
const createTask = async (req, res, next) => {
    try {
        const { title, description,status, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            priority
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
const getTasks = async (req, res,next) => {
    try {
        const tasks = await Task.find({});

        res.status(200).json({ data: tasks });

    } catch (error) {
        next(error)
    }
};


// 3. GET TASK BY ID (GET)
const getTaskById = async (req, res,next) => {
    try {
        const task = await Task.findById(req.params.id);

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
const updateTask = async (req, res,next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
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
const deleteTask = async (req, res,next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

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
    getTaskById,
    updateTask,
    deleteTask
};