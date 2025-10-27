const express = require("express");
const router = express.Router();
const { login, createAdmin } = require("../controllers/authController");

router.post("/login", login); // Admin login
router.post("/create-admin", createAdmin); // register admin

module.exports = router;
