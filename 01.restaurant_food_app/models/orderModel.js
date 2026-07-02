const mongoose = require("mongoose");

//Schema

const orderSchema = new mongoose.Schema(
  {
    foods: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "Food",
      },
    ],

    payment: {},

    buyer: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: ["preparing", "prepared", "on the way", "delivered"],
      default: "preparing",
    },
  },
  { timestamps: true },
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
