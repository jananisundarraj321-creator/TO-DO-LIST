
const Todo = require('../models/Todo');

// GET - Get all tasks
const getTodos = async (req, res) => {

    try {

        const todos = await Todo.find();

        res.status(200).json(todos);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// POST - Add new task
const addTodo = async (req, res) => {

    try {

        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const newTodo = new Todo({
            title: title.trim()
        });

        const savedTodo = await newTodo.save();

        res.status(201).json(savedTodo);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// PUT - Update task
const updateTodo = async (req, res) => {

    try {

        const { id } = req.params;

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json(updatedTodo);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// DELETE - Delete task
const deleteTodo = async (req, res) => {

    try {

        const { id } = req.params;

        const deletedTodo = await Todo.findByIdAndDelete(id);

        if (!deletedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json({
            message: "Todo deleted successfully"
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


module.exports = {
    getTodos,
    addTodo,
    updateTodo,
    deleteTodo
};
