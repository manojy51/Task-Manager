const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTasksByUser,
  updateTask,
  deleteTask
} = require("../controllers/taskController");


router.post("/create", createTask);

router.get("/", getAllTasks);

router.get("/user/:userId", getTasksByUser);

router.put("/update/:id", updateTask);

router.delete("/delete/:id", deleteTask);

module.exports = router;