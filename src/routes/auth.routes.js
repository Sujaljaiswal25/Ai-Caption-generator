const { registerController, loginController, logoutController } = require("../controllers/auth.controllers")
const express = require('express');
// const { model } = require('mongoose');

const router = express.Router();

router.post("/register", registerController)
router.post("/login", loginController)
router.post("/logout", logoutController)

module.exports = router