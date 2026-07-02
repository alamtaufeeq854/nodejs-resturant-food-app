const Category = require("../models/categoryModel");

const createCategoryController = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;

    if (!title) {
      return res.status(500).send({
        success: false,
        message: "Title is Required",
      });
    }

    const newCategory = new Category({ title, imageUrl });

    await newCategory.save();

    return res.status(201).send({
      success: true,
      message: "Category Created Successfully",
      newCategory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in create Category API",
      error,
    });
  }
};

const getAllCategoryController = async (req, res) => {
  try {
    const categories = await Category.find({});

    if (!categories) {
      return res.status(404).send({
        success: false,
        message: "Category Not Found",
      });
    }

    return res.status(200).send({
      success: true,
      totalCategory: categories.length,
      categories,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in GET ALL CATEGORY API",
      error,
    });
  }
};

const updateCategoryController = async (req, res) => {
  try {
    const categoryId = req.params.id;

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).send({
        success: false,
        message: "Category not found",
      });
    }

    const { title, imageUrl } = req.body;

    if (!title) {
      return res.status(500).send({
        success: false,
        message: "Title is Required",
      });
    }

    category.title = title;
    if (imageUrl) category.imageUrl = imageUrl;
    await category.save();

    return res.status(200).send({
      success: true,
      message: "Category updated Successfully",
      category,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in update Category API",
      error,
    });
  }
};

const deleteCategoryController = async (req, res) => {
  try {
    const categoryId = req.params.id;

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).send({
        success: false,
        message: "Category not found",
      });
    }

    await Category.findByIdAndDelete(category);

    return res.status(200).send({
      success: true,
      message: "Category Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in update Category API",
      error,
    });
  }
};

module.exports = {
  createCategoryController,
  getAllCategoryController,
  updateCategoryController,
  deleteCategoryController,
};
