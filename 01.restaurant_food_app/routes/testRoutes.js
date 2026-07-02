const express = require("express");
const { testUserController } = require("../controllers/testController");

const router = express.Router();

/**
 * @swagger
 * /api/v1/test/test-user:
 *   get:
 *     summary: Test user API
 *     tags:
 *       - Test
 *     responses:
 *       200:
 *         description: Test API executed successfully
 */
router.get("/test-user", testUserController);

module.exports = router;
