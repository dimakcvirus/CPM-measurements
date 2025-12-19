const express = require("express");
const router = express.Router();
const authorized = require("../middlewares/authorized");
const {
  getAllUsers,
  changingTheUserRole,
  deleteUser,
} = require("../controllers/user");

//получение всех пользователей
router.get("/users", authorized, async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
});

//изменение роли пользователя

router.put("/users/:id", authorized, async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  const updateRole = await changingTheUserRole(id, role);
  res.json(updateRole);
});

//Удаление пользователя
router.delete("/users/:id", authorized, async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await deleteUser(id);

    if (!deleted) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.json({ message: "Пользователь удален" });
  } catch (error) {
    res.status(500).json({ message: "Ошибка при удалении пользователя" });
  }
});

module.exports = router;
