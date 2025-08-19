const OrderModel = require("../models/orderModel");
const PaymentService = require("./paymentService");

class OrderService {
  async createOrder(orderData) {
    try {
      console.log("Creating payment with order data:", orderData);

      // Mock payment processing
      const paymentResult = await PaymentService.processPayment(
        orderData.paymentInfo
      );
      console.log("Payment result:", paymentResult);

      if (!paymentResult.success) {
        console.error("Payment failed:", paymentResult);
        throw new Error("Payment failed");
      }

      // Create order in the database
      console.log("Creating order in the database with data:", orderData);
      const newOrder = await OrderModel.createOrder(orderData);
      console.log("Order created successfully:", newOrder);

      return newOrder;
    } catch (error) {
      console.error("Error in createOrder method:", error);
      throw new Error(`Order creation failed: ${error.message}`);
    }
  }

  async updateOrder(orderId, updateData) {
    try {
      const updatedOrder = await OrderModel.findByIdAndUpdate(
        orderId,
        updateData,
        { new: true }
      );
      if (!updatedOrder) {
        throw new Error("Order not found");
      }
      return updatedOrder;
    } catch (error) {
      throw new Error(`Order update failed: ${error.message}`);
    }
  }

  async getOrderById(orderId) {
    try {
      const order = await OrderModel.findById(orderId);
      if (!order) {
        throw new Error("Order not found");
      }
      return order;
    } catch (error) {
      throw new Error(`Failed to retrieve order: ${error.message}`);
    }
  }

  async getAllOrders() {
    try {
      const orders = await OrderModel.find({});
      return orders;
    } catch (error) {
      throw new Error(`Failed to retrieve orders: ${error.message}`);
    }
  }
}

module.exports = new OrderService();
