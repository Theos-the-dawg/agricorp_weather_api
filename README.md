# 🌾 Agricorp API – Project Roadmap

## Overview

**Agricorp API** is an Express.js REST API designed to help farmers make informed planting decisions by combining weather forecast data with crop-specific growing requirements.

Rather than simply displaying weather information, the API analyzes current and forecasted weather conditions to recommend which crops are most suitable to plant in a given location.

The project is built using modern backend technologies and follows RESTful API design principles.

### Tech Stack

* Node.js
* Express.js
* Sequelize ORM
* MySQL (MySQL2)
* JWT Authentication
* Axios
* dotenv
* bcrypt
* Express Validator

---

# 🎯 Project Objectives

The API will:

* Retrieve current weather data
* Retrieve 7-day weather forecasts
* Allow users to search weather by city or coordinates
* Analyze weather conditions
* Compare weather against crop growth requirements
* Recommend suitable crops
* Store previous searches and recommendations
* Support authenticated users
* Provide a scalable REST API for future frontend integration

---

# 🗺️ Development Roadmap

---

## Phase 1 — Project Planning

### Task 1: Define Requirements

### Functional Requirements

* User registration
* User login
* Weather lookup
* Weather forecast retrieval
* Crop recommendation engine must include soil and temp
* Saved locations
* Saved recommendations
* Weather history
* geographical data and visual mapping for products/crops

### Non-Functional Requirements

* RESTful architecture
* Secure authentication
* Scalable project structure
* Error handling
* Input validation
* Environment variable configuration

---

## Phase 2 — Database Design

### Task 2: Create Database

Database Name

```text
agro_weather_db
```

---

### Task 3: Create Tables

### Users

| Field     | Type    |
| --------- | ------- |
| id        | Integer |
| name      | String  |
| email     | String  |
| password  | String  |
| role      | String  |
| createdAt | Date    |
| updatedAt | Date    |

---

### Locations

| Field     | Type    |
| --------- | ------- |
| id        | Integer |
| userId    | Integer |
| city      | String  |
| country   | String  |
| latitude  | Decimal |
| longitude | Decimal |

---

### Forecasts

| Field        | Type    |
| ------------ | ------- |
| id           | Integer |
| locationId   | Integer |
| temperature  | Float   |
| humidity     | Integer |
| rainfall     | Float   |
| windSpeed    | Float   |
| pressure     | Float   |
| forecastDate | Date    |

---

### Crops

| Field         | Type    |
| ------------- | ------- |
| id            | Integer |
| cropName      | String  |
| minTemp       | Float   |
| maxTemp       | Float   |
| idealHumidity | Integer |
| idealRainfall | Float   |
| growingSeason | String  |
| soilTypes     |         |

---

### Recommendations

| Field           | Type    |
| --------------- | ------- |
| id              | Integer |
| locationId      | Integer |
| cropId          | Integer |
| confidenceScore | Integer |
| recommendation  | String  |
| generatedAt     | Date    |

---

## Phase 3 — Express Setup

### Task 4

Initialize project

```bash
npm init
```

---

### Task 5

Install packages

```bash
npm install express sequelize mysql2 dotenv axios bcrypt jsonwebtoken cors express-validator helmet morgan
```

Development dependency

```bash
npm install --save-dev nodemon
```

---

### Task 6

Project Structure

```text
src/

config/

controllers/

middleware/

models/

routes/

services/

validators/

utils/

database/

app.js

server.js
```

---

## Phase 4 — Sequelize Configuration

### Task 7

Configure database connection.

### Task 8

Create models

* User
* Location
* Crop
* Forecast
* Recommendation

### Task 9

Define relationships

```text
User
 └── hasMany(Location)

Location
 └── hasMany(Forecast)

Location
 └── hasMany(Recommendation)

Recommendation
 └── belongsTo(Crop)
```

---

## Phase 5 — Authentication

### Task 10

Create Authentication Endpoints

```http
POST /api/auth/register
POST /api/auth/login
```

Implement:

* JWT Authentication
* Password Hashing
* Protected Routes

---

## Phase 6 — Weather Integration

### Task 11

Create Weather Service

Responsibilities

* Connect to Weather API
* Fetch current weather
* Fetch forecast
* Handle errors
* Normalize API responses

---

### Task 12

Weather Endpoints

```http
GET /api/weather/current/:city

GET /api/weather/forecast/:city

GET /api/weather/location
```

---

## Phase 7 — Crop Recommendation Engine

This is the core feature of the application.

### Task 13

Develop Recommendation Algorithm

Input:

* Temperature
* Rainfall
* Humidity
* Wind Speed
* Forecast
* Season

Compare weather conditions with stored crop requirements.

Example

```text
Temperature = 23°C

Humidity = 70%

Rainfall = Moderate

↓

Recommend

✔ Maize

✔ Beans

✔ Tomatoes
```

---

### Task 14

Create Crop Rules

Example

```javascript
const maize = {
    minTemp: 18,
    maxTemp: 27,
    humidity: 60,
    rainfall: "Moderate"
}
```

Store crop requirements inside the database.

---

### Task 15

Recommendation Endpoint

```http
GET /api/recommendations/:city
```

Example Response

```json
{
  "city": "Pretoria",
  "recommendedCrops": [
    {
      "crop": "Maize",
      "score": 95
    },
    {
      "crop": "Beans",
      "score": 92
    },
    {
      "crop": "Tomatoes",
      "score": 89
    }
  ]
}
```

---

## Phase 8 — User Features

### Task 16

Favorite Locations

```http
POST /api/locations
GET /api/locations
DELETE /api/locations/:id
```

---

### Task 17

Recommendation History

Allow users to retrieve previous recommendations.

---

## Phase 9 — API Documentation

Document

* Endpoints
* Authentication
* Request examples
* Response examples
* Error responses

---

## Phase 10 — Testing

Test

* Authentication
* Database
* Weather Integration
* Recommendation Engine
* Validation
* Error Handling

---

## Phase 11 — Deployment

Backend

* Render
* Railway
* DigitalOcean

Database

* Railway MySQL
* PlanetScale

---

# 🌱 Recommended Plant APIs

To make crop recommendations, you'll need crop and plant information in addition to weather data.

## 1. Trefle API ⭐ (Recommended)

**Best for:** Plant species, growth conditions, taxonomy, and environmental preferences.

Provides:

* Plant species
* Scientific names
* Growth requirements
* Sunlight preferences
* Water requirements
* Soil types
* Images

Perfect for building crop recommendation logic.

Documentation:

https://trefle.io/

---

## 2. Perenual API ⭐⭐⭐

**Best overall for agricultural and gardening applications.**

Provides:

* Plant database
* Plant care guides
* Watering schedules
* Sunlight requirements
* Hardiness zones
* Plant diseases
* Fertilizer recommendations

Documentation:

https://perenual.com/docs/api

---

## 3. OpenFarm API

Provides

* Crop growing guides
* Planting instructions
* Harvest information
* Companion planting
* Seasonal advice

Documentation

https://openfarm.cc/

---

## 4. GBIF API

Global Biodiversity Information Facility

Useful for

* Species information
* Distribution
* Scientific taxonomy

Documentation

https://www.gbif.org/developer/summary

---

## 5. USDA PLANTS Database

Provides

* Native plants
* Scientific classification
* Distribution
* Plant characteristics

Documentation

https://plants.sc.egov.usda.gov/

---

# 🌦 Weather APIs

Since you already have weather API keys, these are excellent options if you expand in the future:

* OpenWeatherMap
* WeatherAPI.com
* Tomorrow.io
* Open-Meteo (free)
* Visual Crossing Weather API

---

# 🚀 Future Enhancements

* AI-powered crop recommendations
* Machine Learning yield prediction
* Soil moisture integration
* Pest and disease prediction
* Satellite imagery
* Irrigation scheduling
* Email/SMS weather alerts
* Seasonal analytics dashboard
* Farmer advisory notifications
* Historical weather trend analysis

---

# 🏗️ High-Level Architecture

```text
                 Client
                    │
                    ▼
             Express REST API
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
 Weather Service          Authentication
        │                       │
        ▼                       ▼
 Weather Provider          MySQL Database
        │                       │
        └───────────┬───────────┘
                    ▼
      Crop Recommendation Engine
                    │
          Plant Information API
                    │
                    ▼
      Recommendation Controller
                    │
                    ▼
              JSON Response
```

---

# 📌 Project Vision

The Agricorp API aims to become an Agricultural Decision Support System (ADSS) that empowers farmers with actionable insights by combining real-time weather forecasts and plant growth data. By recommending crops based on environmental conditions, the platform helps improve planting success, optimize resource use, and reduce weather-related farming risks.
