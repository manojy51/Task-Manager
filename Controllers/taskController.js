const Task = require("../models/Task");


// CREATE TASK (assign to user)
exports.createTask = async (req, res) => {
  try {

    const { title, description, assignedTo, priority, deadline, status } = req.body;

    const task = new Task({
      title,
      description,
      assignedTo,
      priority,
      deadline,
      status
    });

    await task.save();

    res.json(task);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET ALL TASKS
exports.getAllTasks = async (req, res) => {
  try {

    const tasks = await Task.find()
      .populate("assignedTo", "name email");

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET TASKS FOR A PARTICULAR USER
exports.getTasksByUser = async (req, res) => {
  try {

    const tasks = await Task.find({ assignedTo: req.params.userId })
      .populate("assignedTo", "name email");

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(task);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {

    await Task.findByIdAndDelete(req.params.id);

    res.json({ message: "Task deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};