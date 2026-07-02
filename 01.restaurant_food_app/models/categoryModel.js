const mongoose = require("mongoose");

//Schema

const categorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Category Title Is Required"],
    },

    imageUrl: {
      type: String,
      default:
        "https://graphicsfamily.com/wp-content/uploads/edd/2021/06/Editable-Photoshop-Food-Logo-Design-PNG-Transparent-2048x2048.png",
    },
  },
  { timestamps: true },
);

const Category = mongoose.model("Category", categorySchema);

module.exports = Category;
