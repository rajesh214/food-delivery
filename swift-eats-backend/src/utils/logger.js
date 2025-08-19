const winston = require("winston");
const expressWinston = require("express-winston");

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: "logs/error.log", level: "error" }),
    new winston.transports.File({ filename: "logs/combined.log" }),
  ],
});

const loggerMiddleware = expressWinston.logger({
  winstonInstance: logger,
  meta: true, // Log request metadata
  msg: "HTTP {{req.method}} {{req.url}}",
  expressFormat: true, // Use the default Express/morgan format
  colorize: false,
});

module.exports = loggerMiddleware;
