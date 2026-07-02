const express = require("express");
const { testUserController } = require("../controllers/testController");

const router = express.Router();
/**
 * @swagger
 * /api/v1/test/test-user:
 *   get:
 *     summary: Test User API
 *     description: Test endpoint to verify that the API server is running and responding correctly.
 *     tags:
 *       - Test
 *     responses:
 *       200:
 *         description: Test API executed successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: test User Data API
 *       500:
 *         description: Internal server error.
 */

router.get("/test-user", testUserController);

module.exports = router;
