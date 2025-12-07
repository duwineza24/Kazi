const express = require("express");
const router = express.Router();
const {
  createUser,
  loginUser,
  getUser,
  logoutUser,
} = require("../controllers/userController");

router.post("/", createUser);
router.post("/login", loginUser);
router.get("/", getUser);
router.post("/logout", logoutUser);
module.exports = router;
