const Todo = require('../models/Todo');
const moment = require('moment');

const home = async(req, res, next) => {
    try{
        const todos = await Todo.find().sort({createdAt: -1}); // 1 = ascending order, -1 = descending order
        res.locals.moment = moment;
        res.render('index', {title: "Todo List", todos: todos});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

const addTodoForm = (req, res, next) => {
    try{
        res.render('add_todo', {title: "Add Todo"});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

const addTodo = async(req, res, next) => {
    try{
        const {title, desc} = req.body;
        if(!title){
            res.status(400).json({message: "Title is requried"});
        }
        const todo = new Todo({title: title, desc: desc});
        await todo.save();
        res.redirect('/');
    } catch(error){
        res.status(500).json({message: error.message});
    }
};
 
const updateTodoForm = async(req, res, next) => {
    try{
        const { id } = req.query;
        const todo = await Todo.findById(id);
        res.render('update_todo', {title: "Update Todo", todo: todo});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

const updateTodo = async(req, res, next) => {
    try{
        const {id} = req.params;
        const {title, desc} = req.body;
        if(!title){
            res.status(400).json({message: "Title is requried"});
        }
        const todo = await Todo.findById(id); //({title: title, desc: desc});
        if(!todo){
            res.status(404).json({message: "Todo Not Found!"});
        }

        todo.title = title;
        todo.desc = desc;

        await todo.save();
        res.redirect('/');
    } catch(error){
        res.status(500).json({message: error.message});
    }
};

const deleteTodoForm = (req, res, next) => {
    try{
        const {id} = req.query;
        res.render('delete_todo', {title: "Delete Todo", id:id});
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

const deleteTodo = async(req, res, next) => {
    try{
        const {id} = req.params;
        await Todo.findByIdAndDelete(id);
        res.redirect('/');
    }catch(error){
        res.status(500).json({message: error.message});
    }
};
module.exports = { 
    home, 
    addTodoForm, 
    addTodo, 
    updateTodoForm, 
    updateTodo,
    deleteTodoForm, 
    deleteTodo
};