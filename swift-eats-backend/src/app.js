const express = require("express");
const bodyParser = require("body-parser");
const orderRoutes = require("./routes/orderRoutes");
const menuRoutes = require("./routes/menuRoutes");
const driverRoutes = require("./routes/driverRoutes");
const errorHandler = require("./utils/errorHandler");
const logger = require("./utils/logger");
const { connectRabbitMQ } = require("./utils/rabbitmq");

const app = express();
const PORT = process.env.PORT || 3005;

// Middleware
app.use(bodyParser.json());
app.use(logger);

// Routes
app.use("/api/orders", orderRoutes);
app.use("/api", menuRoutes);
app.use("/api", driverRoutes);

// Error handling middleware
app.use(errorHandler);

// Start the server
connectRabbitMQ().then(() => {
  console.log("RabbitMQ is ready");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
