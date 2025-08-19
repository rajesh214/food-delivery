const redis = require("redis");
const { promisify } = require("util");
const MenuModel = require("../models/menuModel");

const redisClient = redis.createClient({
  host: "redis", // Use the service name defined in docker-compose.yml
  port: 6379,
});

redisClient.on("error", (err) => {
  console.error("Redis connection error:", err);
});

const getAsync = promisify(redisClient.get).bind(redisClient);
const setAsync = promisify(redisClient.set).bind(redisClient);

module.exports = {
  async getMenuByRestaurantId(restaurantId) {
    const cacheKey = `menu:${restaurantId}`;
    const cachedMenu = await getAsync(cacheKey);
    if (cachedMenu) {
      return JSON.parse(cachedMenu);
    }

    const menu = await MenuModel.getMenuByRestaurantId(restaurantId);
    if (menu) {
      await setAsync(cacheKey, JSON.stringify(menu), "EX", 3600); // Cache for 1 hour
    }
    return menu;
  },

  async getAllMenus() {
    return MenuModel.getAllMenus();
  },

  async createMenu(data) {
    const menu = await MenuModel.createMenu(data);
    return menu;
  },

  async updateMenu(restaurantId, data) {
    const updatedMenu = await MenuModel.updateMenu(restaurantId, data);
    if (updatedMenu) {
      const cacheKey = `menu:${restaurantId}`;
      await setAsync(cacheKey, JSON.stringify(updatedMenu), "EX", 3600);
    }
    return updatedMenu;
  },

  async deleteMenu(restaurantId) {
    const deletedMenu = await MenuModel.deleteMenu(restaurantId);
    if (deletedMenu) {
      const cacheKey = `menu:${restaurantId}`;
      redisClient.del(cacheKey);
    }
    return deletedMenu;
  },
};
