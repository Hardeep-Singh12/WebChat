const express = require("express");
const homeMidleware = require("../midleware/authmidleware");
const adminMidleware = require("../midleware/adminMidleware");
const homerouter = express.Router();


homerouter.get("/home", homeMidleware, (req, res) => {
  res.status(202).json({
    messgae: "welocome to home page"
  })
})

module.exports = homerouter