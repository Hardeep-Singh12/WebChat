let user = require("../format/user")
let bycipt = require("bcrypt")
let jwt = require("jsonwebtoken")

const newData = async (req, res) => {

  try {
    console.log("Incoming body:", req.body);

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing or empty"
      });
    }

    const { name, email, password, role, bio, gender, contact_info } = req.body;

    console.log(name);

    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "You already have an account with this email"
      });
    }

    const salt = await bycipt.genSalt(10);
    const hashedPassword = await bycipt.hash(password, salt);

    const addUser = await user.create({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
      bio,
      gender,
      contact_info
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: addUser
    });

  } catch (error) {
    console.error("Error creating user:", error.message);
    res.status(500).json({
      success: false,
      message: "There is a problem with adding new data",
      error: error.message || error
    });
  }
};

let allUSer = async (req, res) => {
  try {
    let allData = await user.find()
    if (allData) {
      res.status(201).json({
        success: true,
        message: "here are all user",
        data: allData
      });
    }
    res.status(400).json({
      success: false,
      message: "You already have an account with this email"
    });


  } catch (error) {
    console.error("Error creating user:", error.message);
    res.status(500).json({
      success: false,
      message: "There is a problem in showing all data",
      error: error.message || error
    });
  }
}





let login = async (req, res) => {

  try {

    let { email, password } = req.body;
    // check usesr 
    let CheckEmail = await user.findOne({ email })
    if (!CheckEmail) {
      res.status(400).json({
        success: false,
        message: "you are not regiseter try add account first",
      })
    }

    // cheack password
    let passwordCheck = await bycipt.compare(password, CheckEmail.password)
    if (!passwordCheck) {
      return res.status(400).json({
        success: false,
        message: "you are not regiseter try add account first",

      })
    }
    console.log(CheckEmail);


    // token creatng
    let token = jwt.sign({
      name: CheckEmail.name,
      userID: CheckEmail._id,
      role: CheckEmail.role,
      bio: CheckEmail.bio,
      gender: CheckEmail.gender,
      contact_info: CheckEmail.contact_info
    }
      , process.env.JWT_SECRET_KEY,
      {
        expiresIn: "30m"
      })

    res.status(202).json({
      success: true,
      name: CheckEmail.name,
      message: "you are login",
      token,

    })


  } catch (error) {
    console.error("Error creating user:", error);
    res.status(400).json({
      success: false,
      message: "There is a problem while logIn",
      error: error.message || error
    });
  }
};
module.exports = { newData, login, allUSer }