const express = require("express");
const mongoose = require("mongoose");
const registerRoutes = require("./routes/register.routes");
const todoRoutes = require("./routes/todos.routes");
const authRoutes = require("./routes/auth.routes");
const imagesRoutes = require("./routes/images.routes");
const usersRoutes = require("./routes/users.routes");

const cookieParser = require("cookie-parser");
const port = 3001;
const app = express();

app.use(cookieParser());
app.use(express.json()); //по умолчанию express не может работать с json нужно написать это что бы он мог расшифровывать
app.use("/uploads", express.static("uploads")); //что бы изображения были доступны по ссылке
app.use("/api", registerRoutes);
app.use("/api", todoRoutes);
app.use("/api", authRoutes);
app.use("/api", imagesRoutes);
app.use("/api", usersRoutes);

// //региистрация
// app.post("/api/register", async (request, response) => {
//   try {
//     const user = await register(
//       request.body.login,
//       request.body.password,
//       request.body.role
//     );
//     response.json({ message: "Регистрация успешна", user: mapUser(user) });
//   } catch (e) {
//     response.status(500).json({ message: e.message });
//   }
// });
// // авторизация
// app.post("/api/", async (request, response) => {
//   try {
//     const { user, token } = await authorize(
//       request.body.login,
//       request.body.password
//     );
//     response
//       .cookie("token", token, { httpOnly: true })
//       .send({ user: mapUser(user) });
//   } catch (e) {
//     response.status(500).json({ message: e.message });
//   }
// });
// //вход и получения задач
// app.get("/api/todos", authorized, async (request, response) => {
//   const todos = await Task.find();
//   console.log(todos);
//   response.json(todos);
// });

// app.post("/api/todos", async (request, response) => {
//   try {
//     const newTodo = await addTask(request.body);
//     response.send(newTodo);
//     response.json({ message: "добавлен" });
//   } catch (e) {
//     response.status(500).json({ message: e.message });
//   }
// });

// // загрузка изображения на сервер
// app.post("/api/todo/:id/upload", uploadFile, authorized, async (req, res) => {
//   const { comment } = req.body;
//   const author = req.user.login; // Получаем имя автора из middleware authorized

//   // Если есть файл
//   let fileUrl = null;
//   if (req.file) {
//     fileUrl = `/uploads/${req.params.id}/${req.file.filename}`;
//   }

//   const updateData = {};

//   // Добавляем ссылку на файл, если есть
//   if (fileUrl) {
//     updateData.$push = { images: fileUrl };
//   }

//   // Добавляем комментарий с автором, если есть
//   if (comment && author) {
//     const commentObj = {
//       text: comment,
//       author: author,
//       createdAt: new Date(),
//     };
//     if (updateData.$push) {
//       updateData.$push.comments = commentObj;
//     } else {
//       updateData.$push = { comments: commentObj };
//     }
//   }

//   const updatedTodo = await Task.findByIdAndUpdate(req.params.id, updateData, {
//     new: true,
//   });
//   res.json({
//     message: "Данные обновлены",
//     fileUrl,
//     comment: comment ? { text: comment, author } : null,
//     updatedTodo,
//   });
// });

// // Удаление комментария
// app.delete("/api/todo/:id/comment/:commentId", authorized, async (req, res) => {
//   try {
//     const { id, commentId } = req.params;

//     const updatedTodo = await Task.findByIdAndUpdate(
//       id,
//       { $pull: { comments: { _id: commentId } } },
//       { new: true }
//     );

//     if (!updatedTodo) {
//       return res.status(404).json({ message: "Задача не найдена" });
//     }

//     res.json({ message: "Комментарий удален", updatedTodo });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// //Редактирование таски
// app.put("/api/todo/:id/edit", async (req, res) => {
//   const updateTask = await Task.findByIdAndUpdate(
//     req.params.id,
//     req.body, // данные из формы
//     { new: true } // вернуть обновлённый объект
//   );
//   res.json(updateTask);
// });

// //удаление задачи
// app.delete("/api/todo/:id", async (req, res) => {
//   await Task.findByIdAndDelete(req.params.id);
//   res.json({ message: "Удалено" });
// });

// //выход из аккаунта
// app.post("/api/logout", (req, res) => {
//   res.cookie("token", "", { httpOnly: true, expires: new Date(0) });
//   res.status(200).json({ message: "Logged out" });
// });

// // получение всех пользователей
// app.get("/api/users", authorized, async (req, res) => {
//   const users = await getAllUsers();
//   res.json(users);
// });

// //изменение роли пользователя

// app.put("/api/users/:id", authorized, async (req, res) => {
//   const { id } = req.params;
//   const { role } = req.body;

//   const updateRole = await changingTheUserRole(id, role);
//   res.json(updateRole);
// });

// //Удаление пользователя
// app.delete("/api/users/:id", authorized, async (req, res) => {
//   const id = req.params.id;
//   const deleted = await deleteUser(id);
//   console.log("lol", res.json(deleted));
// });

// //Удаление изображения
// app.delete("/api/todo/:id/image", authorized, async (req, res) => {
//   const { id } = req.params;
//   const { imageUrl } = req.body; // ← исправить item на imageUrl
//   try {
//     // Удаляем файл с диска
//     const filePath = path.join(process.cwd(), imageUrl); // ← теперь imageUrl определен
//     if (fs.existsSync(filePath)) {
//       fs.unlinkSync(filePath);
//     }

//     // Удаляем из MongoDB через вашу функцию
//     await deleteImage(id, imageUrl);

//     res.json({ message: "Изображение удалено" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

app.get('/test-route', (req, res) => {
  res.send('Test route works!');
});

async function startApp() {
  try {
    await mongoose.connect(
      "mongodb://user:mongopass@localhost:27017/diplom?authSource=admin"
    );
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });
  } catch (e) {
    console.log(e);
  }
}
startApp();

//curl -X POST http://localhost:3001/api/login -H "Content-Type: application/json" -d '{"login":"test","password":"test"}' -v
