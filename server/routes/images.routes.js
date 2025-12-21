const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const Task = require("../models/Task");
const authorized = require("../middlewares/authorized");
const uploadFile = require("../middlewares/savedFile");
const { deleteImage } = require("../controllers/images");

// загрузка изображения на сервер
router.post("/todo/:id/upload", authorized, uploadFile, async (req, res) => {
  try {
    const { comment } = req.body;
    const file = req.file;

    // 1. Проверяем, пришел ли хотя бы комментарий или файл
    if (!file && !comment) {
      return res
        .status(400)
        .json({ message: "Необходимо добавить файл или комментарий" });
    }

    const taskId = req.params.id;
    const updates = {};
    let fileUrl = null;

    // 2. Если есть файл, формируем URL
    if (file) {
      fileUrl = `/uploads/${taskId}/${file.filename}`;
      updates.$push = { images: fileUrl };
    }

    // 3. Если есть комментарий, добавляем его в массив comments
    if (comment) {
      const newComment = {
        author: req.user.login, // req.user добавляется в middleware 'authorized'
        text: comment,
        createdAt: new Date(),
      };
      // Добавляем оператор $push, если его еще нет
      if (!updates.$push) updates.$push = {};
      updates.$push.comments = newComment;
    }

    // 4. Обновляем задачу в базе данных
    const updatedTodo = await Task.findByIdAndUpdate(
      taskId,
      updates,
      { new: true } // Эта опция вернет обновленный документ
    );

    // 5. Отправляем ответ клиенту
    res.json({
      message: "Контент успешно добавлен",
      fileUrl: fileUrl, // Отправляем URL файла, если он был
      updatedTodo: updatedTodo, // Отправляем всю обновленную задачу
    });
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ message: "Ошибка на сервере" });
  }
});

//Удаление изображения
router.delete("/todo/:id/image", authorized, async (req, res) => {
  const { id } = req.params;
  const { imageUrl } = req.body;
  try {
    // Удаляем файл с диска
    const filePath = path.join(process.cwd(), imageUrl);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log('Файл удален:', filePath);
    } else {
      console.log('Файл не найден:', filePath);
    }

    await deleteImage(id, imageUrl);

    res.json({ message: "Изображение удалено" });
  } catch (error) {
    console.error('Ошибка при удалении изображения:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
