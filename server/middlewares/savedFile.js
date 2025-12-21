const multer = require('multer')
const fs = require("fs");
const path = require("path");

// Куда сохранять файлы
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const todoId = req.params.id;  // Берём id из URL
        const uploadPath = path.join('/usr/src/app/uploads', 'uploads', todoId); // Путь для сохранения файлов

        // Создаём папку, если её нет
        fs.mkdir(uploadPath, { recursive: true }, (err) => {
            if (err) {
                return cb(err, null);  // Если ошибка, возвращаем её
            }
            cb(null, uploadPath);  // Если папка создана, продолжаем
        });
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);  // Генерируем уникальное имя для файла
    },
});

const uploadFile = multer({ storage }).single("file");

module.exports = uploadFile;

