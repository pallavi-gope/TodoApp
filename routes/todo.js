const express = require('express');
const todoController = require('../controllers/Todo');
const router = express.Router();

//Routes
router.get('/', todoController.home);
router.get('/add-todo', todoController.addTodoForm);
router.post('/add-todo', todoController.addTodo);
router.get('/update-todo', todoController.updateTodoForm);
router.post('/update-todo/:id', todoController.updateTodo);
router.get('/delete-todo', todoController.deleteTodoForm);
router.get('/confirm-delete/:id', todoController.deleteTodo);

module.exports = router;