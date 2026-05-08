const Todo = require('../models/Todo');

// Create a new todo — scoped to the logged-in user
exports.createTodo = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const todo = await Todo.create({
            title,
            description,
            status,
            userId: req.user.id, // attach to the authenticated user
        });
        res.status(201).json(todo);
    } catch (error) {
        res.status(400).json({ message: 'Error creating todo', error: error.message });
    }
};

// Get all todos for the logged-in user
exports.getAllTodos = async (req, res) => {
    try {
        const todos = await Todo.findAll({ where: { userId: req.user.id } });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching todos', error: error.message });
    }
};

// Get a single todo by ID (must belong to the logged-in user)
exports.getTodoById = async (req, res) => {
    try {
        const todo = await Todo.findOne({
            where: { id: req.params.id, userId: req.user.id },
        });
        if (!todo) return res.status(404).json({ message: 'Todo not found.' });
        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching todo', error: error.message });
    }
};

// Update a todo (must belong to the logged-in user)
exports.updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findOne({
            where: { id: req.params.id, userId: req.user.id },
        });
        if (!todo) return res.status(404).json({ message: 'Todo not found.' });

        // Auto-set dateCompleted when status is changed to Done
        if (req.body.status === 'Done' && todo.status !== 'Done') {
            req.body.dateCompleted = new Date();
        }

        // Clear dateCompleted if status is changed back to pending
        if (req.body.status === 'pending') {
            req.body.dateCompleted = null;
        }

        await todo.update(req.body);
        res.json(todo);
    } catch (error) {
        res.status(500).json({ message: 'Error updating todo', error: error.message });
    }
};

// Delete a todo (must belong to the logged-in user)
exports.deleteTodo = async (req, res) => {
    try {
        const todo = await Todo.findOne({
            where: { id: req.params.id, userId: req.user.id },
        });
        if (!todo) return res.status(404).json({ message: 'Todo not found.' });

        await todo.destroy();
        res.json({ message: 'Todo deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting todo', error: error.message });
    }
};