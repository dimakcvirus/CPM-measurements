const multer = require('multer')
const fs = require("fs");
const path = require("path");
// Куда сохранять файлы
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const todoId = req.params.id;           // берём id из URL
        const uploadPath = path.join("uploads", todoId); // uploads/12345

        // создаём папку если её нет
        fs.mkdirSync(uploadPath, { recursive: true });

        cb(null, uploadPath);
    },
    filename(req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const uploadFile = multer({storage}).single("file");
module.exports = uploadFile;