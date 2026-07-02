const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");

const registerController = async (req, res) => {
  try {
    const { userName, email, password, address, phone, passkey } = req.body;

    //Validation
    if (!userName || !email || !password || !address || !phone || !passkey) {
      return res.status(500).send({
        success: false,
        message: "Please Provide all the fields",
      });
    }

    // Check user
    const existing = await User.findOne({ email });

    if (existing) {
      return res.status(500).send({
        success: false,
        message: "Email Already Registered Please Login !",
      });
    }

    // Hashing Password
    var salt = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User
    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
      address,
      phone,
      passkey,
    });

    if (!user) {
      return res.status(500).send({
        success: false,
        message: "Something Went wrong while creating User",
      });
    }

    return res.status(201).send({
      success: true,
      message: "User Successfully Registered",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Register API",
      error,
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(500).send({
        success: false,
        message: "Please Provide Email and Password !",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    // Verifying Password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(500).send({
        success: false,
        message: "Invalid Password",
      });
    }

    // Token
    const token = JWT.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    user.password = undefined;

    return res.status(200).send({
      success: true,
      message: "User SuccessFully Login",
      token,
      user,
    });
  } catch (error) {
    console.log({
      success: false,
      message: "Error In Login API",
      error,
    });
  }
};

module.exports = { registerController, loginController };
