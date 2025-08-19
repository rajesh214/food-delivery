const amqp = require("amqplib");

let channel;

async function connectRabbitMQ(retries = 5, delay = 5000) {
  while (retries > 0) {
    try {
      const connection = await amqp.connect("amqp://rabbitmq"); // Use the service name defined in docker-compose.yml
      channel = await connection.createChannel();
      console.log("Connected to RabbitMQ");
      return;
    } catch (error) {
      console.error("Error connecting to RabbitMQ:", error);
      retries -= 1;
      if (retries === 0) {
        console.error("All retries exhausted. Could not connect to RabbitMQ.");
        throw error;
      }
      console.log(
        `Retrying to connect to RabbitMQ in ${
          delay / 1000
        } seconds... (${retries} retries left)`
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

function getChannel() {
  if (!channel) {
    throw new Error("RabbitMQ channel is not initialized");
  }
  return channel;
}

module.exports = { connectRabbitMQ, getChannel };
