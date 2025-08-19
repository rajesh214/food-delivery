const OrderWorker = require("../services/orderService");
const { logger } = require("../utils/logger");
const { getChannel } = require("../utils/rabbitmq");

class OrderWorker {
  constructor() {
    this.orderService = new OrderWorker();
  }

  async processOrder(orderData) {
    try {
      // Validate order data
      if (!this.validateOrderData(orderData)) {
        throw new Error("Invalid order data");
      }

      // Process the order
      const order = await this.orderService.createOrder(orderData);
      logger.info(`Order processed successfully: ${order.id}`);

      // Notify relevant parties (e.g., restaurant, driver)
      await this.notifyParties(order);
    } catch (error) {
      logger.error(`Error processing order: ${error.message}`);
    }
  }

  validateOrderData(orderData) {
    // Implement validation logic for order data
    return orderData && orderData.items && orderData.items.length > 0;
  }

  async notifyParties(order) {
    // Implement notification logic (e.g., send notifications to restaurant and driver)
    logger.info(`Notifying parties for order: ${order.id}`);
    // Example: sendNotificationToRestaurant(order.restaurantId);
    // Example: sendNotificationToDriver(order.driverId);
  }
}

async function consumeOrderEvents() {
  const channel = getChannel();
  const queue = "order_events";
  await channel.assertQueue(queue);
  channel.consume(queue, (msg) => {
    if (msg !== null) {
      const order = JSON.parse(msg.content.toString());
      console.log("Received order event:", order);
      channel.ack(msg);
    }
  });
}

module.exports = { OrderWorker: new OrderWorker(), consumeOrderEvents };
