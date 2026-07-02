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
 *     description: Create a new food item for a restaurant.
 *     tags:
 *       - Food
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
 *               - description
 *               - price
 *               - restaurant
 *             properties:
 *               title:
 *                 type: string
 *                 example: Chicken Burger
 *               description:
 *                 type: string
 *                 example: Crispy chicken burger with cheese.
 *               price:
 *                 type: number
 *                 example: 199
 *               imageUrl:
 *                 type: string
 *                 example: https://example.com/burger.jpg
 *               foodTags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example:
 *                   - Burger
 *                   - Fast Food
 *               category:
 *                 type: string
 *                 example: 686274ab2d93d70dbf2f7445
 *               code:
 *                 type: string
 *                 example: BURGER101
 *               isAvailable:
 *                 type: boolean
 *                 example: true
 *               restaurant:
 *                 type: string
 *                 example: 686274ab2d93d70dbf2f7448
 *               rating:
 *                 type: number
 *                 example: 4.5
 *               ratingCount:
 *                 type: number
 *                 example: 150
 *     responses:
 *       201:
 *         description: Food created successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: New Food Item Created
 *               newFood:
 *                 _id: 686274ab2d93d70dbf2f7445
 *                 title: Chicken Burger
 *                 price: 199
 *                 restaurant: 686274ab2d93d70dbf2f7448
 *       500:
 *         description: Validation or server error.
 */

router.post("/create", authMiddlewares, createFoodController);
/**
 * @swagger
 * /api/v1/food/get-all:
 *   get:
 *     summary: Get all food items
 *     description: Retrieve all food items.
 *     tags:
 *       - Food
 *     responses:
 *       200:
 *         description: Food list fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               totalFoods: 2
 *               foods:
 *                 - title: Chicken Burger
 *                   price: 199
 *                 - title: Veg Pizza
 *                   price: 299
 *       404:
 *         description: Food not found.
 */

router.get("/get-all", getAllFoodController);

/**
 * @swagger
 * /api/v1/food/get-by-id/{id}:
 *   get:
 *     summary: Get food by ID
 *     description: Retrieve a single food item using its ID.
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
 *         description: Food fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Food Successfully Found
 *               food:
 *                 title: Chicken Burger
 *                 price: 199
 *       404:
 *         description: Food not found.
 */

router.get("/get-by-id/:id", getFoodByIdController);

/**
 * @swagger
 * /api/v1/food/get-by-restaurant-id/{id}:
 *   get:
 *     summary: Get foods by restaurant ID
 *     description: Retrieve all food items of a specific restaurant.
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
 *         description: Foods fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Food Successfully Found
 *               foodRestaurant:
 *                 - title: Chicken Burger
 *                 - title: Veg Pizza
 *       404:
 *         description: Food not found with this restaurant.
 */
router.get("/get-by-restaurant-id/:id", getFoodByRestaurantIdController);
/**
 * @swagger
 * /api/v1/food/update/{id}:
 *   put:
 *     summary: Update food item
 *     description: Update an existing food item.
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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Chicken Burger Deluxe
 *               price:
 *                 type: number
 *                 example: 249
 *     responses:
 *       200:
 *         description: Food updated successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Food Successfully Updated
 *       404:
 *         description: Food not found.
 */

router.put("/update/:id", authMiddlewares, updateFoodController);

/**
 * @swagger
 * /api/v1/food/delete/{id}:
 *   delete:
 *     summary: Delete food item
 *     description: Delete a food item using its ID.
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
 *         description: Food deleted successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Food Successfully Deleted
 *       404:
 *         description: Food not found.
 */
router.delete("/delete/:id", authMiddlewares, deleteFoodController);

module.exports = router;
