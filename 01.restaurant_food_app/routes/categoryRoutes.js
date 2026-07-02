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
 *     tags:
 *       - Category
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Category created successfully
 */
router.post("/create", authMiddlewares, createCategoryController);

/**
 * @swagger
 * /api/v1/category/get-all:
 *   get:
 *     summary: Get all categories
 *     tags:
 *       - Category
 *     responses:
 *       200:
 *         description: Categories fetched successfully
 */
router.get("/get-all", getAllCategoryController);

/**
 * @swagger
 * /api/v1/category/update/{id}:
 *   put:
 *     summary: Update category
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
 *         description: Category updated successfully
 */
router.put("/update/:id", authMiddlewares, updateCategoryController);

/**
 * @swagger
 * /api/v1/category/delete/{id}:
 *   delete:
 *     summary: Delete category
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
 */
router.delete("/delete/:id", authMiddlewares, deleteCategoryController);

module.exports = router;
