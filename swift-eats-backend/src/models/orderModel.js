const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Customer",
  },
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Restaurant",
  },
  driverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Driver",
  },
  items: [
    {
      menuItemId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "MenuItem",
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
    min: 0,
  },
  status: {
    type: String,
    enum: ["pending", "in_progress", "completed", "cancelled"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

orderSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

const Order = mongoose.model("Order", orderSchema);

module.exports = {
  createOrder: (data) => Order.create(data),
  getOrderById: (id) => Order.findById(id),
  getAllOrders: () => Order.find(),
  updateOrder: (id, data) => Order.findByIdAndUpdate(id, data, { new: true }),
  deleteOrder: (id) => Order.findByIdAndDelete(id),
};
