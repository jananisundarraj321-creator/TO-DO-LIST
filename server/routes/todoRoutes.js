
const express = require('express');

const router = express.Router();

const {
    getTodos,
    addTodo,
    updateTodo,
    deleteTodo
} = require('../controllers/controller');


// GET - Fetch all tasks
router.get('/', getTodos);

// POST - Create new task
router.post('/', addTodo);

// PUT - Update existing task
router.put('/:id', updateTodo);

// DELETE - Remove task
router.delete('/:id', deleteTodo);


module.exports = router;
