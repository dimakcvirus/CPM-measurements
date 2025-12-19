const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const Task = require("../models/Task");
const authorized = require("../middlewares/authorized");
const uploadFile = require("../middlewares/savedFile");
const { deleteImage } = require("../controllers/images");

// controllers/user.js
async function register(login, password, role = "MANAGER") {
  const existingUser = await User.findOne({ login });
  if (existingUser) {
    throw new Error("такой пользователь уже существует");
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ login, password: passwordHash, role });
  return { user };
}

// загрузка изображения на сервер
router.post("/todo/:id/upload", authorized, uploadFile, async (req, res) => {
  try {
    const { comment } = req.body;
    const author = req.user.login;

    // Проверяем наличие файла
    if (!req.file) {
      return res.status(400).json({ message: "Файл не загружен" });
    }

    const fileUrl = `/uploads/${req.params.id}/${req.file.filename}`;

    // ... остальная логика
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//Удаление изображения
router.delete("/todo/:id/image", authorized, async (req, res) => {
  const { id } = req.params;
  const { imageUrl } = req.body; // ←
  try {
    // Удаляем файл с диска
    const filePath = path.join(process.cwd(), imageUrl); // ← теперь imageUrl определен
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await deleteImage(id, imageUrl);

    res.json({ message: "Изображение удалено" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const loginHandler = async ({ login, password }) => {
  try {
    const { user } = await request("/login", "POST", {
      login,
      password,
    });

    dispatch(setUser(user));
    sessionStorage.setItem("userData", JSON.stringify(user));
  } catch (error) {
    console.error("Ошибка при логине:", error.message);
    setServerError(`Ошибка: ${error.message}`);
  }
};

module.exports = router;
