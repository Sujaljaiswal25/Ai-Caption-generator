const {registerController,loginController} = require("../controllers/auth.controllers")
const express = require('express');
// const { model } = require('mongoose');

const router = express.Router();


router.post("/register",registerController)
router.post("/login",loginController)

module.exports = router