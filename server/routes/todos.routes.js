const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const authorized = require("../middlewares/authorized");
const { addTask } = require("../controllers/todos");

//вход и получения задач
router.get("/todos", authorized, async (request, response) => {
  const todos = await Task.find();
  console.log(todos);
  response.json(todos);
});

//создаиение задачи
router.post("/todos", async (request, response) => {
  try {
    const newTodo = await addTask(request.body);
    response.send(newTodo);
    response.json({ message: "добавлен" });
  } catch (e) {
    response.status(500).json({ message: e.message });
  }
});

//удаление задачи
router.delete("/todo/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Удалено" });
});
//Редактирование таски
router.put("/todo/:id/edit", async (req, res) => {
  const updateTask = await Task.findByIdAndUpdate(
    req.params.id,
    req.body, // данные из формы
    { new: true } // вернуть обновлённый объект
  );
  res.json(updateTask);
});

// Удаление комментария
router.delete("/todo/:id/comment/:commentId", authorized, async (req, res) => {
  try {
    const { id, commentId } = req.params;

    const updatedTodo = await Task.findByIdAndUpdate(
      id,
      { $pull: { comments: { _id: commentId } } },
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Задача не найдена" });
    }

    res.json({ message: "Комментарий удален", updatedTodo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
