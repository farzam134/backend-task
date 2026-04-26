const Task = require('../models/task-model');



// Post Create Task
 
const createTask = async (req, res) => {
    const task = await Task.create(req.body);
    res.json(task);
};


// GET all tasks

const getAllTasks = async (req, res) => {

    const task = await Task.find();
    res.json(task);

}

// GET one task

const getOneTask = async (req,res) => {

    const task = await Task.findById(req.params.id);
    res.json(task);
}


// PUT update task
const updateTask = async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(task);
};



// DELETE task
const deleteTask = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({message: 'Task deleted'});
};



module.exports = { getAllTasks, getOneTask, createTask, updateTask, deleteTask };