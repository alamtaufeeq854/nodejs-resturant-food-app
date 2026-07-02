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
 *     summary: Get logged-in user
 *     description: Retrieve the profile details of the authenticated user.
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User fetched successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               mesage: User successfully found
 *               user:
 *                 _id: 686274ab2d93d70dbf2f7445
 *                 userName: Taufeeq Alam
 *                 email: taufeeq@gmail.com
 *                 phone: "9876543210"
 *                 address: Sasaram, Bihar
 *       404:
 *         description: User not found.
 */
router.get("/get-user", authMiddlewares, getUserController);

/**
 * @swagger
 * /api/v1/user/update-user:
 *   put:
 *     summary: Update user profile
 *     description: Update the authenticated user's profile information.
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userName:
 *                 type: string
 *                 example: Taufeeq Alam
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               address:
 *                 type: string
 *                 example: Sasaram, Bihar
 *     responses:
 *       200:
 *         description: User updated successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               mesage: user successfully Updated
 */

router.put("/update-user", authMiddlewares, updateUserController);

/**
 * @swagger
 * /api/v1/user/reset-password:
 *   post:
 *     summary: Reset password
 *     description: Reset user password using email and passkey.
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - newPassword
 *               - passkey
 *             properties:
 *               email:
 *                 type: string
 *                 example: taufeeq@gmail.com
 *               newPassword:
 *                 type: string
 *                 example: Password@123
 *               passkey:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Password reset successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               mesage: your Password is reset
 *       404:
 *         description: Invalid email or passkey.
 */
router.post("/reset-password", authMiddlewares, resetPasswordController);

/**
 * @swagger
 * /api/v1/user/update-password:
 *   post:
 *     summary: Update password
 *     description: Change password for the authenticated user.
 *     tags:
 *       - User
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *                 example: Password@123
 *               newPassword:
 *                 type: string
 *                 example: NewPassword@123
 *     responses:
 *       200:
 *         description: Password updated successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               mesage: your Password is updated
 *       500:
 *         description: Invalid old password.
 */

router.post("/update-password", authMiddlewares, updatePasswordController);

/**
 * @swagger
 * /api/v1/user/delete/{id}:
 *   delete:
 *     summary: Delete user
 *     description: Delete a user by ID.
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
 *           example: 686274ab2d93d70dbf2f7445
 *     responses:
 *       200:
 *         description: User deleted successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: User Successfully Deleted
 *       404:
 *         description: User not found.
 */

router.delete("/delete/:id", authMiddlewares, deleteUserController);

module.exports = router;
