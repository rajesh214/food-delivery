const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    restaurantId: { type: String, required: true },
    items: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
      },
    ],
  },
  { timestamps: true }
);

const Menu = mongoose.model("Menu", menuSchema);

module.exports = {
  createMenu: (data) => Menu.create(data),
  getMenuByRestaurantId: (restaurantId) => Menu.findOne({ restaurantId }),
  getAllMenus: () => Menu.find(),
  updateMenu: (restaurantId, data) =>
    Menu.findOneAndUpdate({ restaurantId }, data, { new: true }),
  deleteMenu: (restaurantId) => Menu.findOneAndDelete({ restaurantId }),
};
