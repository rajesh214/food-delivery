const DriverModel = require("../models/driverModel"); // Renamed to avoid conflict
const redis = require("redis");
const { promisify } = require("util");

const redisClient = redis.createClient({
  host: "redis", // Use the service name defined in docker-compose.yml
  port: 6379,
});

redisClient.on("error", (err) => {
  console.error("Redis connection error:", err);
});

const getAsync = promisify(redisClient.get).bind(redisClient);
const setAsync = promisify(redisClient.set).bind(redisClient);

class LocationService {
  constructor() {
    this.driverLocations = new Map(); // Store driver locations in memory
  }

  async updateDriverLocation(driverId, locationData) {
    this.driverLocations.set(driverId, locationData);
    const cacheKey = `driver:${driverId}`;
    await setAsync(cacheKey, JSON.stringify(locationData), "EX", 300); // Cache for 5 minutes
  }

  async getDriverLocation(driverId) {
    const cacheKey = `driver:${driverId}`;
    const cachedLocation = await getAsync(cacheKey);
    if (cachedLocation) {
      return JSON.parse(cachedLocation);
    }
    return this.driverLocations.get(driverId) || null;
  }

  getAllDriverLocations() {
    return Array.from(this.driverLocations.entries()).map(
      ([driverId, location]) => ({
        driverId,
        location,
      })
    );
  }
}

module.exports = new LocationService();
