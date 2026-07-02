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
 *     description: Create a new restaurant.
 *     tags:
 *       - Restaurant
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - coords
 *             properties:
 *               title:
 *                 type: string
 *                 example: Domino's Pizza
 *               foods:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - 686274ab2d93d70dbf2f7445
 *               time:
 *                 type: string
 *                 example: 30-40 min
 *               imageUrl:
 *                 type: string
 *                 example: https://example.com/restaurant.jpg
 *               pickup:
 *                 type: boolean
 *                 example: true
 *               delivery:
 *                 type: boolean
 *                 example: true
 *               isOpen:
 *                 type: boolean
 *                 example: true
 *               logoUrl:
 *                 type: string
 *                 example: https://example.com/logo.png
 *               rating:
 *                 type: number
 *                 example: 4.5
 *               ratingCount:
 *                 type: number
 *                 example: 150
 *               code:
 *                 type: string
 *                 example: REST101
 *               coords:
 *                 type: object
 *                 properties:
 *                   latitude:
 *                     type: number
 *                     example: 24.949036
 *                   longitude:
 *                     type: number
 *                     example: 84.012695
 *     responses:
 *       201:
 *         description: Restaurant created successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Restaurant Created Successfully
 *       500:
 *         description: Validation or server error.
 */

router.post("/create", authMiddlewares, createRestaurantController);

/**
 * @swagger
 * /api/v1/restaurant/get-all:
 *   get:
 *     summary: Get all restaurants
 *     description: Retrieve all restaurants.
 *     tags:
 *       - Restaurant
 *     responses:
 *       200:
 *         description: Restaurants fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               totalCount: 2
 *               restaurants:
 *                 - title: Domino's Pizza
 *                   rating: 4.5
 *                 - title: KFC
 *                   rating: 4.3
 *       404:
 *         description: Restaurant not found.
 */

router.get("/get-all", getAllRestaurantController);

/**
 * @swagger
 * /api/v1/restaurant/get-by-id/{id}:
 *   get:
 *     summary: Get restaurant by ID
 *     description: Retrieve restaurant details by ID.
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
 *         description: Restaurant fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               restaurant:
 *                 _id: 686274ab2d93d70dbf2f7445
 *                 title: Domino's Pizza
 *                 rating: 4.5
 *                 delivery: true
 *       404:
 *         description: Restaurant not found.
 */

router.get("/get-by-id/:id", getRestaurantByIdController);

/**
 * @swagger
 * /api/v1/restaurant/delete/{id}:
 *   delete:
 *     summary: Delete restaurant
 *     description: Delete a restaurant by its ID.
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
 *         description: Restaurant deleted successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Restaurant deleted Sucessfully
 *       404:
 *         description: Restaurant not found.
 */
router.delete("/delete/:id", authMiddlewares, deleteRestaurantController);

module.exports = router;
