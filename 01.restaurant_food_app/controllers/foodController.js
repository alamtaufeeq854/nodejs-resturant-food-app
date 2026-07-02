const Food = require("../models/foodModel");

const createFoodController = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      restaurant,
      rating,
      ratingCount,
    } = req.body;

    if (!title || !description || !price || !restaurant) {
      return res.status(500).send({
        success: false,
        message: "All Fields are required !",
      });
    }

    const newFood = new Food({
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      restaurant,
      rating,
      ratingCount,
    });

    await newFood.save();

    return res.status(201).send({
      success: true,
      message: "New Food Item Created",
      newFood,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Create Food API",
      error,
    });
  }
};

const getAllFoodController = async (req, res) => {
  try {
    const foods = await Food.find({});

    if (!foods) {
      return res.status(404).send({
        success: false,
        message: "Food not found",
      });
    }

    return res.status(200).send({
      success: true,
      totalFoods: foods.length,
      foods,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in GET ALL Food API",
      error,
    });
  }
};

const getFoodByIdController = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Food not found",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Food Successfully Found",
      food,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in GET Food BY ID API",
      error,
    });
  }
};

const getFoodByRestaurantIdController = async (req, res) => {
  try {
    const restaurntId = req.params.id;

    if (!restaurntId) {
      return res.status(404).send({
        success: false,
        message: "Please provide Restaurant Id",
      });
    }

    const foodRestaurant = await Food.find({ restaurant: restaurntId });

    if (!foodRestaurant.length) {
      return res.status(404).send({
        success: false,
        message: "Food not found with this restaurant",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Food Successfully Found",
      foodRestaurant,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in GET Food BY RESTAURANT ID API",
      error,
    });
  }
};

const updateFoodController = async (req, res) => {
  try {
    const foodId = req.params.id;

    if (!foodId) {
      return res.status(500).send({
        success: false,
        message: "Please Provide food ID",
      });
    }

    const food = await Food.findById(foodId);

    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Food not found",
      });
    }

    const {
      title,
      description,
      price,
      imageUrl,
      foodTags,
      category,
      code,
      isAvailable,
      restaurant,
      rating,
      ratingCount,
    } = req.body;

    const UpdatedFood = await Food.findByIdAndUpdate(
      foodId,
      {
        title,
        description,
        price,
        imageUrl,
        foodTags,
        category,
        code,
        isAvailable,
        restaurant,
        rating,
        ratingCount,
      },
      { new: true },
    );

    return res.status(200).send({
      success: true,
      message: "Food Successfully Updated",
      UpdatedFood,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in UPDATE Food API",
      error,
    });
  }
};

const deleteFoodController = async (req, res) => {
  try {
    const foodId = req.params.id;

    if (!foodId) {
      return res.status(500).send({
        success: false,
        message: "Please Provide food ID",
      });
    }

    const food = await Food.findById(foodId);

    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Food not found",
      });
    }

    await Food.findByIdAndDelete(foodId);

    return res.status(200).send({
      success: true,
      message: "Food Successfully Deleted",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in DELETE Food API",
      error,
    });
  }
};

module.exports = {
  createFoodController,
  getAllFoodController,
  getFoodByIdController,
  getFoodByRestaurantIdController,
  updateFoodController,
  deleteFoodController,
};
