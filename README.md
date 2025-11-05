# Pokédex - Project

This is a Pokédex app built with a microservice architecture. It features a React frontend and 2 separate Java Spring Boot backends. This project was created for an "OO Systems Development" course.



## Architecture

The project is divided into 3 main components (folders):

* **`pokedex`**: The React (Vite) frontend. This is the user interface.
* **`pokemon-catalog-service`**: A Java/Spring Boot backend (API) that serves all static Pokémon data. It runs on port `8080`.
* **`trainer-collection-service`**: A Java/Spring Boot backend (API) that saves a user's personal Pokémon collection. It runs on port `8081`.



## Features

* Browse and search for Pokémon.
* View detailed information for each Pokémon.
* Compare 2 Pokémon side-by-side.
* Add Pokémon to a personal "My Collection".
* View the saved personal collection.



## Technology Stack

* **Frontend**: React, Vite, `react-router-dom`
* **Backend**: Java 17, Spring Boot, Spring Data JPA, H2 Database



## How to run the project

You must run all 3 applications at the same time.

### 1. Prerequisites

* Java 17+
* Node.js
* An IDE for Java (like IntelliJ or Eclipse)
* A code editor for React (like VS Code)

### 2. Run Backend 1 (Catalog Service)

1.  Open the `pokemon-catalog-service` project in your Java IDE.
2.  Run the `PokemonCatalogServiceApplication.java` file.
3.  **Wait** The first time you run this, watch the console. It will say `"--- Populating database..."`. This can take 1-2 minutes.
4.  When it is ready, it will say "Started... on port **8080**".
5.  Check if it works by opening `http://localhost:8080/api/v1/pokemon/pikachu` in your browser.

### 3. Run Backend 2 (Collection Service)

1.  Open the `trainer-collection-service` project in a **new window** of your Java IDE.
2.  Run the `TrainerCollectionServiceApplication.java` file.
3.  It will start quickly on port **8081**.
4.  Check if it works by opening `http://localhost:8081/api/v1/collection/1` in your browser (it should show `[]`).

### 4. Run Frontend (React UI)

1.  Open the `pokedex` folder in VS Code.
2.  Open a new terminal.
3.  Run `npm install` to install dependencies.
4.  Run `npm run dev` to start the app.
5.  Open **`http://localhost:5173`** in your browser.
