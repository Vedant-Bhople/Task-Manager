const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {

    createTask,
    getTasks,
    markCompleted,
    deleteTask,
    updateTask

} = require("../controllers/taskController");


// CREATE
router.post("/", authMiddleware, createTask);


// GET
router.get("/", authMiddleware, getTasks);


// COMPLETE
router.put("/complete/:id", authMiddleware, markCompleted);


// UPDATE
router.put("/:id", authMiddleware, updateTask);


// DELETE
router.delete("/:id", authMiddleware, deleteTask);


module.exports = router;