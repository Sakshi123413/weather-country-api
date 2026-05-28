# Spring Boot Backend in Nx Monorepo

A production-ready Spring Boot 3+ backend application using Gradle inside an Nx monorepo structure.

## Features

- **Weather API** - Fetch real-time weather data from Open-Meteo API
- **Country API** - Fetch country details from REST Countries API
- Clean layered architecture (Controller → Service → Client → DTO)
- WebClient for reactive HTTP calls
- Global exception handling with structured error responses
- No database, no authentication, no API keys required

## Project Structure

```
monorepo-nx/
├── apps/
│   └── backend-api/          # Spring Boot application
│       ├── src/main/java/com/example/backend/
│       │   ├── BackendApplication.java
│       │   ├── controller/   # REST endpoints
│       │   ├── service/      # Business logic
│       │   ├── client/       # External API integration
│       │   ├── dto/          # Request/Response models
│       │   ├── config/       # WebClient configuration
│       │   └── exception/    # Global exception handling
│       └── src/main/resources/
│           └── application.yml
├── libs/                     # Shared utilities (optional)
├── nx.json                   # Nx configuration
├── package.json              # NPM dependencies
└── .gitignore
```

## Technology Stack

- **Java 17** with Spring Boot 3.2.0
- **Gradle 8.5** build system
- **WebClient** (reactive, non-blocking HTTP client)
- **Open-Meteo API** - Free weather data (no API key)
- **REST Countries API** - Free country data (no API key)
- **Nx Monorepo** - Build system integration

## Getting Started

### Prerequisites

- Java 17 or higher
- Node.js (for Nx CLI)

### Installation

```bash
# Install Nx dependencies
npm install
```

### Running the Application

**Using Nx:**
```bash
nx serve backend-api
```

**Using Gradle directly:**
```bash
cd apps/backend-api
./gradlew bootRun
```

The application will start on `http://localhost:8080`

### Building

**Using Nx:**
```bash
nx build backend-api
```

**Using Gradle:**
```bash
cd apps/backend-api
./gradlew build

```

### Testing

**Using Nx:**
```bash
nx test backend-api
```

**Using Gradle:**
```bash
cd apps/backend-api
./gradlew test
```
frontend run :npx nx dev frontend-web
## API Testing Guide

### Step 1: Start the Application

Open a terminal and run:

```bash
cd apps/backend-api
./gradlew bootRun
```
```frontend run :npx nx dev frontend-web```
Wait for this message:
```
Started BackendApplication in X seconds
Tomcat started on port 8080 (http)
```

**Note:** If you get "Port 8080 already in use" error, run:
```bash
# Windows PowerShell
Get-Process -Name java | Stop-Process -Force

# Then start again
./gradlew bootRun
```

---

### Step 2: Testing APIs

You can test APIs using three methods:
1. **cURL** (Command Line)
2. **Browser** (Direct URL)
3. **Postman** (API Testing Tool)

---

## Weather API

### Test 1: Get Weather for London

**Method 1: cURL**
```bash
curl http://localhost:8080/api/weather?city=London
```

**Method 2: Browser**
```
http://localhost:8080/api/weather?city=London
```
Just paste this URL in your browser and press Enter.

**Method 3: Postman**
1. Open Postman
2. Click **New Request**
3. Set method to **GET**
4. Enter URL: `http://localhost:8080/api/weather?city=London`
5. Click **Send**

**Expected Response (200 OK):**
```json
{
  "city": "London",
  "temperature": 22.1,
  "humidity": 55,
  "windSpeed": 11.5,
  "description": "Clear sky",
  "latitude": 51.50853,
  "longitude": -0.12574
}
```

---

### Test 2: Get Weather for Paris

**cURL:**
```bash
curl http://localhost:8080/api/weather?city=Paris
```

**Browser:**
```
http://localhost:8080/api/weather?city=Paris
```

**Postman:**
- Method: **GET**
- URL: `http://localhost:8080/api/weather?city=Paris`

**Expected Response (200 OK):**
```json
{
  "city": "Paris",
  "temperature": 20.5,
  "humidity": 73,
  "windSpeed": 3.1,
  "description": "Clear sky",
  "latitude": 48.85341,
  "longitude": 2.3488
}
```

---

### Test 3: Invalid City (Error Case)

**cURL:**
```bash
curl http://localhost:8080/api/weather?city=InvalidCityXYZ
```

**Browser:**
```
http://localhost:8080/api/weather?city=InvalidCityXYZ
```

**Postman:**
- Method: **GET**
- URL: `http://localhost:8080/api/weather?city=InvalidCityXYZ`

**Expected Response (404 Not Found):**
```json
{
  "timestamp": "2026-05-27T09:14:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "City not found: InvalidCityXYZ",
  "path": "/api/weather"
}
```

---

## Country API

### Test 1: Get France Details

**cURL:**
```bash
curl http://localhost:8080/api/country/france
```

**Browser:**
```
http://localhost:8080/api/country/france
```

**Postman:**
- Method: **GET**
- URL: `http://localhost:8080/api/country/france`

**Expected Response (200 OK):**
```json
[
  {
    "name": {
      "common": "France",
      "official": "French Republic"
    },
    "capitals": ["Paris"],
    "population": 66351959,
    "region": "Europe",
    "subregion": "Western Europe",
    "languages": {
      "fra": "French"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "area": 551695.0,
    "timezones": ["UTC+01:00"],
    "flag": "🇫🇷"
  }
]
```

---

### Test 2: Get Germany Details

**cURL:**
```bash
curl http://localhost:8080/api/country/germany
```

**Browser:**
```
http://localhost:8080/api/country/germany
```

**Postman:**
- Method: **GET**
- URL: `http://localhost:8080/api/country/germany`

**Expected Response (200 OK):**
```json
[
  {
    "name": {
      "common": "Germany",
      "official": "Federal Republic of Germany"
    },
    "capitals": ["Berlin"],
    "population": 83240525,
    "region": "Europe",
    "subregion": "Western Europe",
    "languages": {
      "deu": "German"
    },
    "currencies": {
      "EUR": {
        "name": "Euro",
        "symbol": "€"
      }
    },
    "area": 357114.0,
    "timezones": ["UTC+01:00"],
    "flag": "🇩🇪"
  }
]
```

---

### Test 3: Invalid Country (Error Case)

**cURL:**
```bash
curl http://localhost:8080/api/country/xyzinvalid
```

**Browser:**
```
http://localhost:8080/api/country/xyzinvalid
```

**Postman:**
- Method: **GET**
- URL: `http://localhost:8080/api/country/xyzinvalid`

**Expected Response (404 Not Found):**
```json
{
  "timestamp": "2026-05-27T09:14:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "Country not found: xyzinvalid",
  "path": "/api/country/xyzinvalid"
}
```

---

## More Test Examples

### Weather API - Try These Cities:

**cURL Commands:**
```bash
curl http://localhost:8080/api/weather?city=Tokyo
curl http://localhost:8080/api/weather?city=Dubai
curl http://localhost:8080/api/weather?city=New+York
curl http://localhost:8080/api/weather?city=Mumbai
```

**Browser URLs:**
```
http://localhost:8080/api/weather?city=Tokyo
http://localhost:8080/api/weather?city=Dubai
http://localhost:8080/api/weather?city=New+York
http://localhost:8080/api/weather?city=Mumbai
```

---

### Country API - Try These Countries:

**cURL Commands:**
```bash
curl http://localhost:8080/api/country/japan
curl http://localhost:8080/api/country/india
curl http://localhost:8080/api/country/brazil
curl http://localhost:8080/api/country/australia
```

**Browser URLs:**
```
http://localhost:8080/api/country/japan
http://localhost:8080/api/country/india
http://localhost:8080/api/country/brazil
http://localhost:8080/api/country/australia
```

---

## Postman Collection Setup

### Quick Steps:
1. Open Postman
2. Click **"New"** → **"HTTP Request"**
3. Set method to **GET**
4. Enter any of the URLs above
5. Click **Send**
6. View response in bottom panel

### Postman Tips:
- **No headers required** - APIs work without authentication
- **No body required** - All data comes in URL
- **Response format** - JSON
- **Status codes** - 200 (Success), 404 (Not Found), 502 (Bad Gateway)

---

## Browser Testing Tips

- Just paste the URL and press Enter
- JSON will display directly in browser
- For better viewing, install a JSON viewer extension:
  - Chrome: **JSON Viewer**
  - Firefox: **JSONView**

---

## Troubleshooting

### Issue: "Port 8080 already in use"

**Solution:**
```bash
# Windows PowerShell
Get-Process -Name java | Stop-Process -Force

# Then restart
./gradlew bootRun
```

### Issue: "Connection refused"

**Solution:**
- Make sure the application is running
- Check if you see: `Tomcat started on port 8080`
- Wait 5-10 seconds after starting

### Issue: curl not found (Windows)

**Solution:** Use PowerShell instead:
```powershell
# Weather API
(Invoke-WebRequest -Uri "http://localhost:8080/api/weather?city=London").Content | ConvertFrom-Json

# Country API
(Invoke-WebRequest -Uri "http://localhost:8080/api/country/france").Content | ConvertFrom-Json
```

---

## API Quick Reference

| API | Method | Endpoint | Example |
|-----|--------|----------|---------|
| Weather | GET | `/api/weather?city={city}` | `/api/weather?city=London` |
| Country | GET | `/api/country/{name}` | `/api/country/france` |

---

## Error Handling

The application provides structured error responses:

**404 Not Found:**
```json
{
  "timestamp": "2026-05-27T08:30:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "City not found: InvalidCity",
  "path": "/api/weather"
}
```

**502 Bad Gateway:**
```json
{
  "timestamp": "2026-05-27T08:30:00.000",
  "status": 502,
  "error": "Bad Gateway",
  "message": "Failed to fetch weather data: Connection timeout",
  "path": "/api/weather"
}
```

## Architecture

### Layers

1. **Controller** - REST endpoints, request validation
2. **Service** - Business logic, data transformation
3. **Client** - External API integration using WebClient
4. **DTO** - Data transfer objects for API requests/responses
5. **Config** - Spring beans and WebClient configuration
6. **Exception** - Custom exceptions and global error handling

### Design Principles

- Separation of concerns
- Dependency injection
- Reactive programming with WebClient
- Clean error handling with custom exceptions
- Production-ready code structure

## External APIs

### Open-Meteo Weather API
- **Website:** https://open-meteo.com/
- **Documentation:** https://open-meteo.com/en/docs
- **Features:** Free weather data, no API key required
- **Used for:** Current weather, temperature, humidity, wind speed

### REST Countries API
- **Website:** https://restcountries.com/
- **Documentation:** https://restcountries.com/
- **Features:** Free country data, no API key required
- **Used for:** Country details, population, languages, currencies

## License

MIT
