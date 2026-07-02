const express = require("express");
const {
  getUserController,
  updateUserController,
  resetPasswordController,
  updatePasswordController,
  deleteUserController,
} = require("../controllers/userController");
const authMiddlewares = require("../middlewares/authMiddlewares");

const router = express.Router();

/**
 * @swagger
 * /api/v1/user/get-user:
 *   get:
 *     summary: Get logged-in user details
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User details fetched successfully
 */
router.get("/get-user", authMiddlewares, getUserController);

/**
 * @swagger
 * /api/v1/user/update-user:
 *   put:
 *     summary: Update user profile
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User updated successfully
 */
router.put("/update-user", authMiddlewares, updateUserController);

/**
 * @swagger
 * /api/v1/user/reset-password:
 *   post:
 *     summary: Reset user password
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Password reset successfully
 */
router.post("/reset-password", authMiddlewares, resetPasswordController);

/**
 * @swagger
 * /api/v1/user/update-password:
 *   post:
 *     summary: Update user password
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Password updated successfully
 */
router.post("/update-password", authMiddlewares, updatePasswordController);

/**
 * @swagger
 * /api/v1/user/delete/{id}:
 *   delete:
 *     summary: Delete user
 *     tags:
 *       - User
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
 *         description: User deleted successfully
 */
router.delete("/delete/:id", authMiddlewares, deleteUserController);

module.exports = router;
