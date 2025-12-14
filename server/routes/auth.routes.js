const express = require("express");
const router = express.Router();
const { authorize } = require("../controllers/user");
const mapUser = require("../helpers/mapUser");

// Авторизация (вход)
router.post("/login", async (request, response) => {
  try {
    const { user, token } = await authorize(
      request.body.login,
      request.body.password
    );
    response
      .cookie("token", token, { httpOnly: true })
      .send({ user: mapUser(user) });
  } catch (e) {
    response.status(500).json({ message: e.message });
  }
});

//выход из аккаунта
router.post("/logout", (req, res) => {
  res.cookie("token", "", { httpOnly: true, expires: new Date(0) });
  res.status(200).json({ message: "Logged out" });
});

module.exports = router;
