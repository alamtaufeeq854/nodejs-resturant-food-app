const Food = require("../models/foodModel");
const Order = require("../models/orderModel");

const placeorderController = async (req, res) => {
  try {
    const { cart, payment } = req.body;

    if (!cart) {
      return res.status(500).send({
        success: false,
        message: "Please provide food cart",
      });
    }

    let total = 0;

    cart.map((i) => {
      total += i.price;
    });

    const newOrder = new Order({
      foods: cart,
      payment: total,
      buyer: req.user.id,
    });

    await newOrder.save();

    return res.status(201).send({
      success: true,
      message: "Order Placed Successfully",
      newOrder,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In PlaceOrder API",
      error,
    });
  }
};

const orderStatusController = async (req, res) => {
  try {
    const orderId = req.params.id;
    if (!orderId) {
      return res.status(404).send({
        success: false,
        message: "Please provide the order ID",
      });
    }

    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true },
    );

    if (!order) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).send({
      success: true,
      message: "Order status Updated",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Order Status API",
      error,
    });
  }
};

module.exports = { placeorderController, orderStatusController };
