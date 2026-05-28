# API Validation Testing Guide

## ✅ Fixed: Exact Match Validation

The Country and Weather APIs now validate for **exact matches only**. Partial or invalid names will return proper error responses.

---

## 🌍 Country API Validation

### ✅ Valid Requests (Should Work)

#### Test 1: Exact country name - "india"
```bash
curl http://localhost:8080/api/country/india
```
**Expected:** ✅ 200 OK - Returns India data

#### Test 2: Exact country name - "france"
```bash
curl http://localhost:8080/api/country/france
```
**Expected:** ✅ 200 OK - Returns France data

#### Test 3: Case-insensitive - "INDIA"
```bash
curl http://localhost:8080/api/country/INDIA
```
**Expected:** ✅ 200 OK - Returns India data (case-insensitive match)

#### Test 4: Case-insensitive - "India"
```bash
curl http://localhost:8080/api/country/India
```
**Expected:** ✅ 200 OK - Returns India data

---

### ❌ Invalid Requests (Should Return 404 Error)

#### Test 5: Partial name - "ind"
```bash
curl http://localhost:8080/api/country/ind
```
**Expected:** ❌ 404 Not Found
```json
{
  "timestamp": "2026-05-27T10:00:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "Country not found: ind. Please provide a valid country name.",
  "path": "/api/country/ind"
}
```

#### Test 6: Partial name - "indi"
```bash
curl http://localhost:8080/api/country/indi
```
**Expected:** ❌ 404 Not Found
```json
{
  "timestamp": "2026-05-27T10:00:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "Country not found: indi. Please provide a valid country name.",
  "path": "/api/country/indi"
}
```

#### Test 7: Partial name - "in"
```bash
curl http://localhost:8080/api/country/in
```
**Expected:** ❌ 404 Not Found
```json
{
  "timestamp": "2026-05-27T10:00:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "Country not found: in. Please provide a valid country name.",
  "path": "/api/country/in"
}
```

#### Test 8: Invalid country - "xyz123"
```bash
curl http://localhost:8080/api/country/xyz123
```
**Expected:** ❌ 404 Not Found

---

## 🌤️ Weather API Validation

### ✅ Valid Requests (Should Work)

#### Test 1: Exact city name - "London"
```bash
curl http://localhost:8080/api/weather?city=London
```
**Expected:** ✅ 200 OK - Returns London weather

#### Test 2: Exact city name - "Paris"
```bash
curl http://localhost:8080/api/weather?city=Paris
```
**Expected:** ✅ 200 OK - Returns Paris weather

#### Test 3: Exact city name - "Tokyo"
```bash
curl http://localhost:8080/api/weather?city=Tokyo
```
**Expected:** ✅ 200 OK - Returns Tokyo weather

---

### ❌ Invalid Requests (Should Return 404 Error)

#### Test 4: Partial name - "Lon"
```bash
curl http://localhost:8080/api/weather?city=Lon
```
**Expected:** ❌ 404 Not Found
```json
{
  "timestamp": "2026-05-27T10:00:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "City not found: Lon. Please provide a valid city name.",
  "path": "/api/weather"
}
```

#### Test 5: Too short - "in"
```bash
curl http://localhost:8080/api/weather?city=in
```
**Expected:** ❌ 404 Not Found
```json
{
  "timestamp": "2026-05-27T10:00:00.000",
  "status": 404,
  "error": "Not Found",
  "message": "City not found: in. Please provide a complete city name.",
  "path": "/api/weather"
}
```

#### Test 6: Too short - "a"
```bash
curl http://localhost:8080/api/weather?city=a
```
**Expected:** ❌ 404 Not Found

#### Test 7: Partial name - "Par"
```bash
curl http://localhost:8080/api/weather?city=Par
```
**Expected:** ❌ 404 Not Found

#### Test 8: Invalid city - "xyzinvalid123"
```bash
curl http://localhost:8080/api/weather?city=xyzinvalid123
```
**Expected:** ❌ 404 Not Found

---

## 📊 Validation Summary

| Input | Country API | Weather API |
|-------|-------------|-------------|
| "india" | ✅ 200 OK | N/A |
| "ind" | ❌ 404 Error | N/A |
| "indi" | ❌ 404 Error | N/A |
| "in" | ❌ 404 Error | ❌ 404 Error (too short) |
| "London" | N/A | ✅ 200 OK |
| "Lon" | N/A | ❌ 404 Error |
| "a" | N/A | ❌ 404 Error (too short) |
| "xyz123" | ❌ 404 Error | ❌ 404 Error |

---

## 🔧 Validation Rules Applied

### Country API:
1. ✅ **Exact match only** - Country name must match exactly (case-insensitive)
2. ✅ **Checks both common and official names** - "USA" or "United States" both work
3. ✅ **No partial matches** - "ind" won't return India
4. ✅ **Proper error response** - 404 with clear message

### Weather API:
1. ✅ **Exact match validation** - City name must match the returned name
2. ✅ **Minimum length check** - City name must be at least 3 characters
3. ✅ **No partial matches** - "Lon" won't return London
4. ✅ **Proper error response** - 404 with clear message

---

## 🎯 How Validation Works

### Country API Logic:
```java
// Fetches all matching countries from REST Countries API
List<CountryResponse> countries = countryClient.getCountryByName(name);

// Filters for EXACT match only (case-insensitive)
List<CountryResponse> exactMatches = countries.stream()
    .filter(country -> {
        String commonName = country.getName().getCommon();
        String officialName = country.getName().getOfficial();
        
        return commonName.equalsIgnoreCase(name) ||
               officialName.equalsIgnoreCase(name);
    })
    .toList();

// If no exact match, throw 404 error
if (exactMatches.isEmpty()) {
    throw new ResourceNotFoundException("Country not found: " + name);
}
```

### Weather API Logic:
```java
// Get city from geocoding API
String cityName = location.getName();

// Validate exact match (case-insensitive)
if (!cityName.equalsIgnoreCase(city)) {
    throw new ResourceNotFoundException("City not found: " + city);
}

// Check minimum length (prevents "in", "a", etc.)
if (city.length() < 3) {
    throw new ResourceNotFoundException("City not found: " + city + ". Please provide a complete city name.");
}
```

---

## 🧪 Quick Test Commands

### Test Valid Cases:
```bash
# Country API - Valid
curl http://localhost:8080/api/country/india
curl http://localhost:8080/api/country/france
curl http://localhost:8080/api/country/japan

# Weather API - Valid
curl http://localhost:8080/api/weather?city=London
curl http://localhost:8080/api/weather?city=Paris
curl http://localhost:8080/api/weather?city=Tokyo
```

### Test Invalid Cases:
```bash
# Country API - Invalid (should return 404)
curl http://localhost:8080/api/country/ind
curl http://localhost:8080/api/country/indi
curl http://localhost:8080/api/country/in

# Weather API - Invalid (should return 404)
curl http://localhost:8080/api/weather?city=Lon
curl http://localhost:8080/api/weather?city=Par
curl http://localhost:8080/api/weather?city=in
curl http://localhost:8080/api/weather?city=a
```

---

## ✅ Expected Behavior

**BEFORE Fix:**
- ❌ "ind" → Returns India (partial match)
- ❌ "indi" → Returns India (partial match)
- ❌ "in" → Returns India (partial match)
- ❌ "Lon" → Returns London (partial match)

**AFTER Fix:**
- ✅ "ind" → Returns 404 Error
- ✅ "indi" → Returns 404 Error
- ✅ "in" → Returns 404 Error
- ✅ "Lon" → Returns 404 Error
- ✅ "india" → Returns India data (exact match)
- ✅ "London" → Returns London weather (exact match)

---

## 🎉 Success Criteria

- ✅ Partial matches are rejected
- ✅ Only exact matches are accepted (case-insensitive)
- ✅ Proper 404 error responses with clear messages
- ✅ Minimum length validation for city names
- ✅ Clean architecture maintained
- ✅ Global exception handling working properly
