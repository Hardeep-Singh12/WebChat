const express = require("express");
const router = express.Router();
const { newData, login, allUSer } = require("../controller/userController")

router.post("/addUser", newData);
router.post("/login", login);
router.get("/find", allUSer);

module.exports = router;
