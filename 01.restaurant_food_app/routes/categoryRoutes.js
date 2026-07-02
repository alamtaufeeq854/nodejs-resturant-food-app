const express = require("express");

const authMiddlewares = require("../middlewares/authMiddlewares");
const {
  createCategoryController,
  getAllCategoryController,
  updateCategoryController,
  deleteCategoryController,
} = require("../controllers/categoryController");

const router = express.Router();
/**
 * @swagger
 * /api/v1/category/create:
 *   post:
 *     summary: Create a new category
 *     description: Creates a new food category.
 *     tags:
 *       - Category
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
 *             properties:
 *               title:
 *                 type: string
 *                 example: Fast Food
 *               imageUrl:
 *                 type: string
 *                 example: https://example.com/category.jpg
 *     responses:
 *       201:
 *         description: Category created successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Category Created Successfully
 *               newCategory:
 *                 _id: 686274ab2d93d70dbf2f7445
 *                 title: Fast Food
 *                 imageUrl: https://example.com/category.jpg
 *       500:
 *         description: Validation or server error
 */
router.post("/create", authMiddlewares, createCategoryController);
/**
 * @swagger
 * /api/v1/category/get-all:
 *   get:
 *     summary: Get all categories
 *     description: Retrieve all available food categories.
 *     tags:
 *       - Category
 *     responses:
 *       200:
 *         description: Categories fetched successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               totalCategory: 2
 *               categories:
 *                 - _id: 686274ab2d93d70dbf2f7445
 *                   title: Fast Food
 *                   imageUrl: https://example.com/category.jpg
 *                 - _id: 686274ab2d93d70dbf2f7446
 *                   title: Chinese
 *                   imageUrl: https://example.com/chinese.jpg
 *       404:
 *         description: Category not found
 */
router.get("/get-all", getAllCategoryController);

/**
 * @swagger
 * /api/v1/category/update/{id}:
 *   put:
 *     summary: Update category
 *     description: Update an existing category.
 *     tags:
 *       - Category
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
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Fast Food
 *               imageUrl:
 *                 type: string
 *                 example: https://example.com/new-image.jpg
 *     responses:
 *       200:
 *         description: Category updated successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Category updated Successfully
 *               category:
 *                 _id: 686274ab2d93d70dbf2f7445
 *                 title: Fast Food
 *                 imageUrl: https://example.com/new-image.jpg
 *       404:
 *         description: Category not found
 */
router.put("/update/:id", authMiddlewares, updateCategoryController);
/**
 * @swagger
 * /api/v1/category/delete/{id}:
 *   delete:
 *     summary: Delete category
 *     description: Delete a category by its ID.
 *     tags:
 *       - Category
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
 *         description: Category deleted successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Category Deleted Successfully
 *       404:
 *         description: Category not found
 */
router.delete("/delete/:id", authMiddlewares, deleteCategoryController);

module.exports = router;
