const { Kafka } = require('kafkajs');
const locationService = require('../services/locationService');

const kafka = new Kafka({
  clientId: 'swift-eats',
  brokers: ['localhost:9092'] // Adjust based on your Kafka setup
});

const consumer = kafka.consumer({ groupId: 'location-updates' });

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'driver-locations', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const locationData = JSON.parse(message.value.toString());
      await locationService.updateDriverLocation(locationData);
    },
  });
};

run().catch(console.error);

module.exports = {
  run,
};