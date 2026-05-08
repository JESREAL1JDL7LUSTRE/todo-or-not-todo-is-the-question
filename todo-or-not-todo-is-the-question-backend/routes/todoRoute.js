const router = require('express').Router();
const ctrl = require('../controllers/todoController');
const auth = require('../middleware/auth'); // protect all todo routes

// All routes below require a valid JWT token
router.get('/', auth, ctrl.getAllTodos);
router.get('/:id', auth, ctrl.getTodoById);
router.post('/', auth, ctrl.createTodo);
router.put('/:id', auth, ctrl.updateTodo);
router.delete('/:id', auth, ctrl.deleteTodo);

module.exports = router;