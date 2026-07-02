const express = require("express");
const {
  registerController,
  loginController,
} = require("../controllers/authControllers");

const router = express.Router();
/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Creates a new user account.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userName
 *               - email
 *               - password
 *               - address
 *               - phone
 *               - passkey
 *             properties:
 *               userName:
 *                 type: string
 *                 example: Taufeeq Alam
 *               email:
 *                 type: string
 *                 example: taufeeq@gmail.com
 *               password:
 *                 type: string
 *                 example: Password@123
 *               address:
 *                 type: string
 *                 example: Sasaram, Bihar
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               passkey:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       201:
 *         description: User registered successfully
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: User Successfully Registered
 *       500:
 *         description: Validation or server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Email Already Registered Please Login !
 */
router.post("/register", registerController);
/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login user
 *     description: Authenticates a user and returns a JWT token.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: taufeeq@gmail.com
 *               password:
 *                 type: string
 *                 example: Password@123
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: User SuccessFully Login
 *               token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxxxxxx
 *               user:
 *                 _id: 686274ab2d93d70dbf2f7445
 *                 userName: Taufeeq Alam
 *                 email: taufeeq@gmail.com
 *                 address: Sasaram, Bihar
 *                 phone: "9876543210"
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: User not found
 *       500:
 *         description: Invalid credentials or server error
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Invalid Password
 */
router.post("/login", loginController);

module.exports = router;
