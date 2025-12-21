require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); // Добавляем CORS
const registerRoutes = require("./routes/register.routes");
const todoRoutes = require("./routes/todos.routes");
const authRoutes = require("./routes/auth.routes");
const imagesRoutes = require("./routes/images.routes");
const usersRoutes = require("./routes/users.routes");

const cookieParser = require("cookie-parser");
const port = 3002;
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json()); //по умолчанию express не может работать с json нужно написать это что бы он мог расшифровывать
//что бы изображения были доступны по ссылке
app.use("/uploads", express.static(path.join("/usr/src/app/uploads", "uploads")));
app.use("/api", registerRoutes);
app.use("/api", todoRoutes);
app.use("/api", authRoutes);
app.use("/api", imagesRoutes);
app.use("/api", usersRoutes);

app.use(express.static(path.join(__dirname, "../frontend/dist")));

// SPA fallback через router (без '*' напрямую)
app.use((req, res, next) => {
  if (req.path.startsWith("/api")) return next(); // пропускаем API
  res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"));
});

app.get("/test-route", (req, res) => {
  res.send("Test route works!");
});

async function startApp() {
  try {
    await mongoose.connect(process.env.DB_CONNECTION_STRING);
    app.listen(port, () => {
      console.log(`Server started on port ${port}`);
    });
  } catch (e) {
    console.log("Error connecting to MongoDB:", e);
  }
}

startApp();

//curl -X POST http://localhost:3001/api/login -H "Content-Type: application/json" -d '{"login":"test","password":"test"}' -v
