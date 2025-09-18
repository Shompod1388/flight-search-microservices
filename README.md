# Flight Search Microservices

This project is a microservices-based application for searching and booking flights. It consists of multiple services that handle different aspects of the flight search and booking process.

## Project Structure

```
flight-search-microservices
├── services
│   ├── flight-service       # Service for handling flight-related operations
│   ├── user-service         # Service for managing user accounts and authentication
│   └── booking-service      # Service for processing flight bookings
├── gateway                  # API Gateway for routing requests to the appropriate services
└── README.md                # Project documentation
```

## Services Overview

### Flight Service
- **Path:** `services/flight-service`
- **Description:** This service is responsible for managing flight data and search operations. It provides endpoints to search for flights based on various criteria.

### User Service
- **Path:** `services/user-service`
- **Description:** This service handles user registration, authentication, and management. It provides endpoints for user-related operations.

### Booking Service
- **Path:** `services/booking-service`
- **Description:** This service manages flight bookings and payment processing. It provides endpoints to create and manage bookings.

### API Gateway
- **Path:** `gateway`
- **Description:** The API Gateway serves as a single entry point for clients to interact with the underlying services. It routes requests to the appropriate service and aggregates responses.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to each service directory and install dependencies:
   ```
   cd services/flight-service
   npm install
   cd ../user-service
   npm install
   cd ../booking-service
   npm install
   ```

3. Navigate to the gateway directory and install dependencies:
   ```
   cd ../../gateway
   npm install
   ```

4. Start each service:
   ```
   cd services/flight-service
   npm start
   cd ../user-service
   npm start
   cd ../booking-service
   npm start
   ```

5. Start the API Gateway:
   ```
   cd ../../gateway
   npm start
   ```

## Usage Guidelines

- Use the API Gateway to access the services.
- Refer to the individual service documentation for specific endpoints and request/response formats.

## License

This project is licensed under the MIT License.