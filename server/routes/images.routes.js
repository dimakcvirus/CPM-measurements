const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const Task = require("../models/Task");
const authorized = require("../middlewares/authorized");
const uploadFile = require("../middlewares/savedFile");
const { deleteImage } = require("../controllers/images");

// загрузка изображения на сервер
router.post("/todo/:id/upload", uploadFile, authorized, async (req, res) => {
  const { comment } = req.body;
  const author = req.user.login; // Получаем имя автора из middleware authorized

  // Если есть файл
  let fileUrl = null;
  if (req.file) {
    fileUrl = `/uploads/${req.params.id}/${req.file.filename}`;
  }

  const updateData = {};

  // Добавляем ссылку на файл, если есть
  if (fileUrl) {
    updateData.$push = { images: fileUrl };
  }

  // Добавляем комментарий с автором, если есть
  if (comment && author) {
    const commentObj = {
      text: comment,
      author: author,
      createdAt: new Date(),
    };
    if (updateData.$push) {
      updateData.$push.comments = commentObj;
    } else {
      updateData.$push = { comments: commentObj };
    }
  }

  const updatedTodo = await Task.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
  });
  res.json({
    message: "Данные обновлены",
    fileUrl,
    comment: comment ? { text: comment, author } : null,
    updatedTodo,
  });
});

//Удаление изображения
router.delete("/todo/:id/image", authorized, async (req, res) => {
  const { id } = req.params;
  const { imageUrl } = req.body; // ← исправить item на imageUrl
  try {
    // Удаляем файл с диска
    const filePath = path.join('/usr/src/app/uploads', 'uploads', imageUrl.replace('/uploads/', ''));
    console.log('Попытка удалить файл:', filePath);
 
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log('Файл удален:', filePath);
    } else {
      console.log('Файл не найден:', filePath);
    }

    // Удаляем из MongoDB через вашу функцию
    await deleteImage(id, imageUrl);

    res.json({ message: "Изображение удалено" });
  } catch (error) {
    console.error('Ошибка при удалении изображения:', error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
