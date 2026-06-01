# Movie Rental System

A full-stack Movie Rental System with a Spring Boot backend and React frontend.

## Features

- **JWT Authentication**: Secure login and registration.
- **Role-Based Access**: 
  - Admin users can add, edit, and delete movies.
  - Customer users can browse movies, rent, and return them.
- **Movie Catalog**: View available movies with titles, genres, and release years.
- **Rental Management**: Rent movies, view rental history, and return movies.
- **Review System**: Leave star ratings and comments on movies.

## Prerequisites

- Java 17
- Maven
- MySQL Server (running on localhost:3306)
- Node.js & npm (for the frontend)

## Backend Setup (Spring Boot)

1. Create a MySQL database named `movie_rental_db`. You can adjust the credentials in `src/main/resources/application.properties` (default is root/root).
2. Open a terminal in the root directory (`MovieRentalSystem`).
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`.

*Note: On first launch, the app will automatically populate the database with an Admin user, a Customer user, and 4 sample movies.*

**Default Accounts:**
- Admin: `admin@test.com` / `admin123`
- Customer: `customer@test.com` / `customer123`

## Frontend Setup (React)

1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`.
