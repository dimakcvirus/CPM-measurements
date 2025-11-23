const express = require("express");
const mongoose = require("mongoose");
const mapUser = require('./helpers/mapUser')
const Task = require('./models/Task')
const authorized = require(
    "./middlewares/authorized"
)
const uploadFile = require("./middlewares/savedFile")
const { register, authorize } = require("./controllers/user");
const { addTask} = require("./controllers/todos")

const cookieParser = require('cookie-parser');
const port = 3001;
const app = express();

app.use(cookieParser())
app.use(express.json()); //по умолчанию express не может работать с json нужно написать это что бы он мог расшифровывать
app.use('/uploads', express.static('uploads'));//что бы изображения были доступны по ссылке
//региистрация
app.post("/api/register", async (request, response) => {
  try {
    const { user } = await register(
      request.body.login,
      request.body.password,
      request.body.role,
    );
    response.json({ message: "Регистрация успешна", user:mapUser(user) });
  } catch (e) {
    response.status(500).json({ message: e.message });
  }
});
// авторизация
app.post("/api/", async (request, response) => {
  try {
    const {user,token} = await authorize(request.body.login, request.body.password);
    response.cookie("token", token,{httpOnly:true,})
    .send({user:mapUser(user)})
  } catch (e) {
    response.status(500).json({ message: e.message });
  }
});
//вход и получения задач
app.get('/api/todos',authorized,async (request,response)=>{
    const todos = await Task.find()
    console.log(todos)
   response.json(todos)
})

app.post('/api/todos', async (request, response)=>{
  try {
    const newTodo = await addTask(request.body);
     response.send(newTodo)
    response.json({ message: "добавлен"  });
  } catch (e) {
    response.status(500).json({ message: e.message });
  }
})
// загрузка изображения на сервер
app.post('/api/todo/:id/upload',uploadFile, async (req, res) => {
  const { comment } = req.body;

  // Если есть файл
  let fileUrl = null;
  if (req.file) {
    fileUrl = `/uploads/${req.params.id}/${req.file.filename}`;
  }

  const updatedTodo = await Task.findByIdAndUpdate(
      req.params.id,
      {
        // Добавляем ссылку на файл, если есть
        ...(fileUrl ? { $push: { images: fileUrl } } : {}),
        // Добавляем комментарий, если есть
        ...(comment ? { $push: { comments: comment } } : {})
      },
      { new: true }
  );

  res.json({ message: "Данные обновлены", fileUrl, comment, updatedTodo });
});

async function startApp() {
  try {
    await mongoose.connect(
      "mongodb://user:mongopass@localhost:27017/diplom?authSource=admin",
    );
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });
  } catch (e) {
    console.log(e);
  }
}
startApp();
