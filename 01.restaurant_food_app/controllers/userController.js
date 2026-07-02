const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const getUserController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).send({
        success: false,
        mesage: "User not found",
      });
    }

    // Hide Password
    user.password = undefined;

    return res.status(200).send({
      success: true,
      mesage: "User successfully found",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      mesage: "error in GET User API",
      error,
    });
  }
};

const updateUserController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).send({
        success: false,
        mesage: "user not found",
      });
    }

    const { userName, address, phone } = req.body;
    if (userName) user.userName = userName;
    if (phone) user.phone = phone;
    if (address) user.address = address;

    // save User
    await user.save();

    return res.status(200).send({
      success: true,
      mesage: "user successfully Updated",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      mesage: "error in UPDATE User API",
      error,
    });
  }
};

const resetPasswordController = async (req, res) => {
  try {
    const { email, newPassword, passkey } = req.body;

    if (!email || !newPassword || !passkey) {
      return res.status(500).send({
        success: false,
        mesage: "All fields are required !",
        error,
      });
    }

    const user = await User.findOne({ email, passkey });

    if (!user) {
      return res.status(404).send({
        success: false,
        mesage: "Invalid email or Password",
        error,
      });
    }

    // Hashing Password
    var salt = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    return res.status(200).send({
      success: true,
      mesage: "your Password is reset",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      mesage: "error in Password RESET API",
      error,
    });
  }
};

const updatePasswordController = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).send({
        success: false,
        mesage: "User not found",
        error,
      });
    }

    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(500).send({
        success: false,
        mesage: "Please Provide Old and New Password",
      });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(500).send({
        success: false,
        mesage: "Invalid Old Password",
      });
    }

    // Hashing Password
    var salt = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    return res.status(200).send({
      success: true,
      mesage: "your Password is updated",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      mesage: "error in Password Update API",
      error,
    });
  }
};

const deleteUserController = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    return res.status(200).send({
      success: true,
      message: "User Successfully Deleted",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Delete API",
      error,
    });
  }
};

module.exports = {
  getUserController,
  updateUserController,
  resetPasswordController,
  updatePasswordController,
  deleteUserController,
};
