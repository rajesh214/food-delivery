const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

// Create a new order
router.post("/", orderController.createOrder.bind(orderController));

// Get an order by ID
router.get("/:id", orderController.getOrder.bind(orderController));

// Update an order by ID
router.put("/:id", orderController.updateOrder.bind(orderController));

// Delete an order by ID
router.delete("/:id", orderController.deleteOrder.bind(orderController));

// Get all orders
router.get("/", orderController.getAllOrders.bind(orderController));

module.exports = router;
