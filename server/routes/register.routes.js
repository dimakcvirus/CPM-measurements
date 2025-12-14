const express = require("express");
const router = express.Router();
const { register } = require("../controllers/user");
const mapUser = require("../helpers/mapUser");

//региистрация
router.post("/register", async (request, response) => {
  try {
    const user = await register(
      request.body.login,
      request.body.password,
      request.body.role
    );
    response.json({ message: "Регистрация успешна", user: mapUser(user) });
  } catch (e) {
    response.status(500).json({ message: e.message });
  }
});

module.exports = router;
