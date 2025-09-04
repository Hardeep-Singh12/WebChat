const jwt = require("jsonwebtoken");

let homeMidleware = (req, res, next) => {
  let header = req.headers["authorization"]
  let token = header && header.split(" ")[1]
  console.log(token);

  if (!token) {
    res.status(400).json({
      message: "the user is not auth pls login first"
    })
  }

  // decoring user
  try {
    let decodedUser = jwt.verify(token, process.env.JWT_SECRET_KEY)
    console.log(decodedUser);

    req.userInfo = decodedUser

    next()

  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: "the user is not decoded"
    })
  }
}
module.exports = homeMidleware