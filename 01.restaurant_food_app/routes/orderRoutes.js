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
 *     description: Creates a new order for the authenticated user.
 *     tags:
 *       - Order
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cart
 *             properties:
 *               cart:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 686274ab2d93d70dbf2f7445
 *                     price:
 *                       type: number
 *                       example: 299
 *               payment:
 *                 type: object
 *                 properties:
 *                   method:
 *                     type: string
 *                     example: Cash on Delivery
 *                   status:
 *                     type: string
 *                     example: Pending
 *     responses:
 *       201:
 *         description: Order placed successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Order Placed Successfully
 *               newOrder:
 *                 foods:
 *                   - 686274ab2d93d70dbf2f7445
 *                   - 686274ab2d93d70dbf2f7446
 *                 payment: 498
 *                 buyer: 6a43e4a812a160bd71470a70
 *                 status: preparing
 *                 _id: 6a43e84812a160bd71470a74
 *       500:
 *         description: Validation or server error.
 */

router.post("/placeorder", authMiddlewares, placeorderController);

/**
 * @swagger
 * /api/v1/order/orderstatus/{id}:
 *   post:
 *     summary: Update order status
 *     description: Allows an admin to update the status of an existing order.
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
 *         example: 6a434c7d2b9d7b77caa108ee
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 example: Prepared
 *     responses:
 *       200:
 *         description: Order status updated successfully.
 *         content:
 *           application/json:
 *             example:
 *               success: true
 *               message: Order status Updated
 *       404:
 *         description: Order not found.
 *         content:
 *           application/json:
 *             example:
 *               success: false
 *               message: Order not found
 *       500:
 *         description: Internal server error.
 */

router.post(
  "/orderstatus/:id",
  authMiddlewares,
  adminMiddlewares,
  orderStatusController,
);

module.exports = router;
