const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    vehicle: {
      type: String,
      required: true,
    },
    location: {
      type: {
        type: String,
        enum: ["Point"], // 'location.type' must be 'Point'
        required: true,
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    status: {
      type: String,
      enum: ["available", "busy", "offline"],
      default: "available",
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Create a geospatial index for the location field
driverSchema.index({ location: "2dsphere" });

const Driver = mongoose.model("Driver", driverSchema);

module.exports = {
  createDriver: (data) => Driver.create(data),
  getDriverById: (id) => Driver.findById(id),
  getAllDrivers: () => Driver.find(),
  updateDriverLocation: (id, location) =>
    Driver.findByIdAndUpdate(id, { location }, { new: true }),
  deleteDriver: (id) => Driver.findByIdAndDelete(id),
};
