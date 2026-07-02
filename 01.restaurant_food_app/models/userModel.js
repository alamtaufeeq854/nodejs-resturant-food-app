const mongoose = require("mongoose");

//Schema

const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: [true, "Username is required"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
    },

    address: {
      type: Array,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },

    userType: {
      type: String,
      required: [true, "User Type is required"],
      default: "Client",
      enum: ["Client", "Admin", "Vendor", "Driver"],
    },

    profile: {
      type: String,
      default:
        "https://cdn.pixabay.com/photo/2020/07/01/12/58/icon-5359553_1280.png",
    },

    passkey: {
      type: String,
      required: [true, "Passkey is required"],
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
