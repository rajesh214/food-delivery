const DriverModel = require("../models/driverModel");
const LocationService = require("../services/locationService");

class DriverController {
  async updateDriverLocation(req, res) {
    const { driverId, location } = req.body;

    try {
      // Validate input
      if (!driverId || !location) {
        return res
          .status(400)
          .json({ message: "Driver ID and location are required." });
      }

      // Update driver location
      const updatedDriver = await DriverModel.updateLocation(
        driverId,
        location
      );
      if (!updatedDriver) {
        return res.status(404).json({ message: "Driver not found." });
      }

      // Notify location service
      LocationService.notifyLocationUpdate(driverId, location);

      return res.status(200).json({
        message: "Driver location updated successfully.",
        driver: updatedDriver,
      });
    } catch (error) {
      console.error("Error updating driver location:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  }

  async getDriverInfo(req, res) {
    const { driverId } = req.params;

    try {
      // Validate input
      if (!driverId) {
        return res.status(400).json({ message: "Driver ID is required." });
      }

      // Fetch driver information
      const driverInfo = await DriverModel.findById(driverId);
      if (!driverInfo) {
        return res.status(404).json({ message: "Driver not found." });
      }

      return res.status(200).json(driverInfo);
    } catch (error) {
      console.error("Error fetching driver info:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  }

  async updateLocation(req, res) {
    try {
      const { id: driverId } = req.params;
      const { location } = req.body;

      if (!location) {
        return res.status(400).json({ message: "Location data is required." });
      }

      const updatedDriver = await DriverModel.updateLocation(
        driverId,
        location
      );
      if (!updatedDriver) {
        return res.status(404).json({ message: "Driver not found." });
      }

      LocationService.updateDriverLocation(driverId, location);

      return res
        .status(200)
        .json({ message: "Driver location updated successfully." });
    } catch (error) {
      console.error("Error updating driver location:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  }

  async getAllDrivers(req, res) {
    try {
      const drivers = await DriverModel.findAll(); // Assuming a method to fetch all drivers
      return res.status(200).json(drivers);
    } catch (error) {
      console.error("Error fetching drivers:", error);
      return res.status(500).json({ message: "Internal server error." });
    }
  }
}

module.exports = new DriverController();
