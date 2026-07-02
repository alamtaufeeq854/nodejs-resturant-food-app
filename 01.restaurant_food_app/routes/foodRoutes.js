const express = require("express");

const authMiddlewares = require("../middlewares/authMiddlewares");
const {
  createFoodController,
  getAllFoodController,
  getFoodByIdController,
  getFoodByRestaurantIdController,
  updateFoodController,
  deleteFoodController,
} = require("../controllers/foodController");

const router = express.Router();

/**
 * @swagger
 * /api/v1/food/create:
 *   post:
 *     summary: Create a new food item
 *     tags:
 *       - Food
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Food created successfully
 */
router.post("/create", authMiddlewares, createFoodController);

/**
 * @swagger
 * /api/v1/food/get-all:
 *   get:
 *     summary: Get all food items
 *     tags:
 *       - Food
 *     responses:
 *       200:
 *         description: Food list fetched successfully
 */
router.get("/get-all", getAllFoodController);

/**
 * @swagger
 * /api/v1/food/get-by-id/{id}:
 *   get:
 *     summary: Get food by ID
 *     tags:
 *       - Food
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Food fetched successfully
 */
router.get("/get-by-id/:id", getFoodByIdController);

/**
 * @swagger
 * /api/v1/food/get-by-restaurant-id/{id}:
 *   get:
 *     summary: Get foods by restaurant ID
 *     tags:
 *       - Food
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Foods fetched successfully
 */
router.get("/get-by-restaurant-id/:id", getFoodByRestaurantIdController);

/**
 * @swagger
 * /api/v1/food/update/{id}:
 *   put:
 *     summary: Update food item
 *     tags:
 *       - Food
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Food updated successfully
 */
router.put("/update/:id", authMiddlewares, updateFoodController);

/**
 * @swagger
 * /api/v1/food/delete/{id}:
 *   delete:
 *     summary: Delete food item
 *     tags:
 *       - Food
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Food deleted successfully
 */
router.delete("/delete/:id", authMiddlewares, deleteFoodController);

module.exports = router;
