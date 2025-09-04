const express = require("express");
const homeMidleware = require("../midleware/authmidleware");
const adminMidleware = require("../midleware/adminMidleware");
const adminRouter = express.Router();


adminRouter.get("/admin", homeMidleware, adminMidleware, (req, res) => {
  res.status(202).json({
    messgae: "welocome to admin page"
  })
})

module.exports = adminRouter