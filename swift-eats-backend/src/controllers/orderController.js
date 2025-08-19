const OrderService = require("../services/orderService");

class OrderController {
  async createOrder(req, res) {
    try {
      const orderData = req.body;

      console.log("Request Body:", req.body); // Log the request body for debugging
      console.log("Extracted Order Data:", orderData); // Log extracted order data
      console.log("Payment Info:", orderData.paymentInfo); // Log payment info for debugging

      // Validate required fields
      if (
        !orderData.customerId ||
        !orderData.restaurantId ||
        !orderData.items ||
        !orderData.totalAmount ||
        !orderData.paymentInfo
      ) {
        return res.status(400).json({
          message: "Missing required fields in the request body",
        });
      }

      const newOrder = await OrderService.createOrder(orderData);
      res.status(201).json(newOrder);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error creating order", error: error.message });
    }
  }

  async getOrder(req, res) {
    try {
      const orderId = req.params.id;
      const order = await OrderService.getOrderById(orderId);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.status(200).json(order);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error retrieving order", error: error.message });
    }
  }

  async getAllOrders(req, res) {
    try {
      const orders = await OrderService.getAllOrders();
      res.status(200).json(orders);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error fetching orders", error: error.message });
    }
  }

  async updateOrder(req, res) {
    try {
      const orderId = req.params.id;
      const updatedData = req.body;
      const updatedOrder = await OrderService.updateOrder(orderId, updatedData);
      if (!updatedOrder) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.status(200).json(updatedOrder);
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error updating order", error: error.message });
    }
  }

  async deleteOrder(req, res) {
    try {
      const orderId = req.params.id;
      const deletedOrder = await OrderService.deleteOrder(orderId);
      if (!deletedOrder) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.status(204).send();
    } catch (error) {
      res
        .status(500)
        .json({ message: "Error deleting order", error: error.message });
    }
  }
}

module.exports = new OrderController();
