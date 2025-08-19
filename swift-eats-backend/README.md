# SwiftEats Backend

SwiftEats is a modern food delivery service designed to provide a seamless experience for customers, restaurants, and drivers. This backend platform is built using Node.js and Express, ensuring high performance, scalability, and resilience.

## Features

- **Reliable Order Processing**: The system can handle a peak load of 500 orders per minute, ensuring that order-taking capabilities remain unaffected by third-party service unreliability.
- **High-Performance Menu Browsing**: Customers can browse restaurant menus with a response time of under 200ms, even under heavy load.
- **Real-Time Driver Location Tracking**: The platform ingests GPS location data from up to 10,000 concurrent drivers, providing customers with live updates on their driver's location.

## Project Structure

The project is organized into several key directories:

- **src**: Contains the main application code, including controllers, models, routes, services, utilities, and workers.
- **tests**: Contains unit and integration tests to ensure the functionality and reliability of the application.
- **docker-compose.yml**: Defines the services and configurations needed to run the application in a Docker environment.
- **package.json**: Lists the project dependencies and scripts for building and running the application.
- **README.md**: Provides an overview and instructions for setting up and using the project.
- **PROJECT_STRUCTURE.md**: Explains the structure of the project and the purpose of each folder and key module.
- **ARCHITECTURE.md**: Details the architectural design, including the chosen pattern and technology justifications.
- **API-SPECIFICATION.yml**: Provides a clear specification for the APIs designed in the project.
- **CHAT_HISTORY.md**: Chronicles the design journey with the AI assistant, highlighting key decision points and evaluations made during development.

## Getting Started

To run the SwiftEats backend locally, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd swift-eats-backend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Set up the database**: Ensure that your database is configured correctly in `src/config/db.js`.

4. **Run the application**:
   ```
   npm start
   ```

5. **Access the API**: The API will be available at `http://localhost:3000`.

## Deployment

The application is containerized using Docker and can be deployed using Docker Compose. Follow these steps:

1. **Build the Docker Images**:
   ```bash
   docker-compose build
   ```

2. **Start the Containers**:
   ```bash
   docker-compose up -d
   ```

3. **Verify the Services**:
   ```bash
   docker ps
   ```

4. **Access the Application**:
   - The backend API is available at `http://localhost:3005`.

## Testing

- **Unit Tests**: Located in the `tests/unit` directory.
- **Integration Tests**: Located in the `tests/integration` directory.
- **Run Tests**:
  ```bash
  npm test
  ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.