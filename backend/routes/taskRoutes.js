const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Task = require('../models/Task');
const { protect, admin } = require('../middleware/authMiddleware');

router.get(
    '/',
    protect,
    asyncHandler(async (req, res) => {
        let tasks;
        if (req.user.role === 'admin') {
            tasks = await Task.find({}).populate('user', 'name email');
        } else {
            tasks = await Task.find({ user: req.user._id });
        }
        res.json(tasks);
    })
);

router.post(
    '/',
    protect,
    asyncHandler(async (req, res) => {
        const { title, description, status } = req.body;

        const task = new Task({
            user: req.user._id,
            title,
            description,
            status,
        });

        const createdTask = await Task.create(task);
        res.status(201).json(createdTask);
    })
);

router.put(
    '/:id',
    protect,
    asyncHandler(async (req, res) => {
        const task = await Task.findById(req.params.id);

        if (task) {
            if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
                res.status(401);
                throw new Error('Not authorized to update this task');
            }

            task.title = req.body.title || task.title;
            task.description = req.body.description || task.description;
            task.status = req.body.status || task.status;

            const updatedTask = await task.save();
            res.json(updatedTask);
        } else {
            res.status(404);
            throw new Error('Task not found');
        }
    })
);

router.delete(
    '/:id',
    protect,
    asyncHandler(async (req, res) => {
        const task = await Task.findById(req.params.id);

        if (task) {
            if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
                res.status(401);
                throw new Error('Not authorized to delete this task');
            }

            await task.deleteOne();
            res.json({ message: 'Task removed' });
        } else {
            res.status(404);
            throw new Error('Task not found');
        }
    })
);

module.exports = router;
