const express = require("express");

const authMiddlewares = require("../middlewares/authMiddlewares");
const {
  createRestaurantController,
  getAllRestaurantController,
  getRestaurantByIdController,
  deleteRestaurantController,
} = require("../controllers/restaurantController");

const router = express.Router();

/**
 * @swagger
 * /api/v1/restaurant/create:
 *   post:
 *     summary: Create a new restaurant
 *     tags:
 *       - Restaurant
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Restaurant created successfully
 */
router.post("/create", authMiddlewares, createRestaurantController);

/**
 * @swagger
 * /api/v1/restaurant/get-all:
 *   get:
 *     summary: Get all restaurants
 *     tags:
 *       - Restaurant
 *     responses:
 *       200:
 *         description: Restaurants fetched successfully
 */
router.get("/get-all", getAllRestaurantController);

/**
 * @swagger
 * /api/v1/restaurant/get-by-id/{id}:
 *   get:
 *     summary: Get restaurant by ID
 *     tags:
 *       - Restaurant
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Restaurant fetched successfully
 */
router.get("/get-by-id/:id", getRestaurantByIdController);

/**
 * @swagger
 * /api/v1/restaurant/delete/{id}:
 *   delete:
 *     summary: Delete restaurant
 *     tags:
 *       - Restaurant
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
 *         description: Restaurant deleted successfully
 */
router.delete("/delete/:id", authMiddlewares, deleteRestaurantController);

module.exports = router;
