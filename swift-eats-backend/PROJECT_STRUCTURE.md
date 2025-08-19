# PROJECT_STRUCTURE.md

# Project Structure Overview

The `swift-eats-backend` project is organized into several key directories and files, each serving a specific purpose in the architecture of the food delivery service. Below is a detailed explanation of the structure:

## Directory Structure

```
swift-eats-backend
├── src
│   ├── app.js
│   ├── config
│   │   └── db.js
│   ├── controllers
│   │   ├── orderController.js
│   │   ├── menuController.js
│   │   └── driverController.js
│   ├── models
│   │   ├── orderModel.js
│   │   ├── menuModel.js
│   │   └── driverModel.js
│   ├── routes
│   │   ├── orderRoutes.js
│   │   ├── menuRoutes.js
│   │   └── driverRoutes.js
│   ├── services
│   │   ├── paymentService.js
│   │   ├── locationService.js
│   │   └── orderService.js
│   ├── utils
│   │   ├── logger.js
│   │   └── errorHandler.js
│   └── workers
│       ├── locationWorker.js
│       └── orderWorker.js
├── tests
│   ├── unit
│   │   ├── orderController.test.js
│   │   ├── menuController.test.js
│   │   └── driverController.test.js
│   └── integration
│       ├── orderRoutes.test.js
│       ├── menuRoutes.test.js
│       └── driverRoutes.test.js
├── docker-compose.yml
├── package.json
├── README.md
├── PROJECT_STRUCTURE.md
├── ARCHITECTURE.md
├── API-SPECIFICATION.yml
└── CHAT_HISTORY.md
```

## File Descriptions

- **src/app.js**: The entry point of the application. It initializes the Express app, sets up middleware, and defines the routes for the application.

- **src/config/db.js**: Contains the database configuration and connection logic, ensuring that the application can connect to the database.

- **src/controllers/**: This directory contains controller files that handle the business logic for different entities:
  - **orderController.js**: Manages order-related operations such as creating, updating, and retrieving orders.
  - **menuController.js**: Manages menu-related operations, including fetching restaurant menus and their statuses.
  - **driverController.js**: Handles driver-related operations, such as updating driver locations and retrieving driver information.

- **src/models/**: This directory contains model files that define the data structures and methods for interacting with the database:
  - **orderModel.js**: Represents the order data structure.
  - **menuModel.js**: Represents the menu data structure.
  - **driverModel.js**: Represents the driver data structure.

- **src/routes/**: This directory contains route files that define the API endpoints and link them to the corresponding controllers:
  - **orderRoutes.js**: Defines endpoints for order-related operations.
  - **menuRoutes.js**: Defines endpoints for menu-related operations.
  - **driverRoutes.js**: Defines endpoints for driver-related operations.

- **src/services/**: This directory contains service files that encapsulate business logic and external service interactions:
  - **paymentService.js**: Contains logic for processing payments, including mocking the payment gateway functionality.
  - **locationService.js**: Handles logic for processing GPS location updates from drivers.
  - **orderService.js**: Contains business logic for managing orders.

- **src/utils/**: This directory contains utility files that provide common functionalities:
  - **logger.js**: Provides logging functionality for tracking and debugging.
  - **errorHandler.js**: Middleware for handling errors in the application.

- **src/workers/**: This directory contains worker files that handle background tasks:
  - **locationWorker.js**: Processes incoming location updates from drivers.
  - **orderWorker.js**: Handles order-related tasks such as fulfillment and notifications.

- **tests/**: This directory contains test files organized into unit and integration tests to ensure the functionality of the application:
  - **unit/**: Contains unit tests for controllers.
  - **integration/**: Contains integration tests for routes.

- **docker-compose.yml**: Defines the services and configurations needed to run the application in a Docker environment.

- **package.json**: Configuration file for npm, listing dependencies, scripts, and metadata for the project.

- **README.md**: Documentation for the project, including an overview, setup instructions, and usage guidelines.

- **PROJECT_STRUCTURE.md**: This file, providing an overview of the project structure.

- **ARCHITECTURE.md**: Details and justifies the architectural design, including chosen patterns and technology justifications.

- **API-SPECIFICATION.yml**: Provides a clear specification for the APIs designed in the project.

- **CHAT_HISTORY.md**: Chronicles the design journey with the AI assistant, highlighting key decision points and evaluations made during development.

## Additional Directories

- **logs**: Contains application logs for debugging and monitoring.
- **workers**: Includes background workers for processing asynchronous tasks, such as order events and location updates.
- **utils**: Utility functions and modules, such as error handling and RabbitMQ connection management.

## Deployment

- **Dockerfile**: Defines the Docker image for the application.
- **docker-compose.yml**: Configures multi-container deployment, including MongoDB, Redis, and RabbitMQ.