const express = require("express");
const router = express.Router();
const driverController = require("../controllers/driverController"); // Use the exported instance directly

// Route to update driver location
router.post(
  "/drivers/:id/location",
  driverController.updateLocation.bind(driverController)
);

// Route to get driver information
router.get(
  "/drivers/:id",
  driverController.getDriverInfo.bind(driverController)
);

// Route to get all drivers
router.get("/drivers", driverController.getAllDrivers.bind(driverController));

module.exports = router;
