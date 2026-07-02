const express = require("express");

const authMiddlewares = require("../middlewares/authMiddlewares");
const {
  placeorderController,
  orderStatusController,
} = require("../controllers/orderController");
const adminMiddlewares = require("../middlewares/adminMiddlewares");

const router = express.Router();

/**
 * @swagger
 * /api/v1/order/placeorder:
 *   post:
 *     summary: Place a new order
 *     tags:
 *       - Order
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Order placed successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/placeorder", authMiddlewares, placeorderController);

/**
 * @swagger
 * /api/v1/order/orderstatus/{id}:
 *   post:
 *     summary: Update order status (Admin only)
 *     tags:
 *       - Order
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
 *         description: Order status updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */
router.post(
  "/orderstatus/:id",
  authMiddlewares,
  adminMiddlewares,
  orderStatusController,
);

module.exports = router;
