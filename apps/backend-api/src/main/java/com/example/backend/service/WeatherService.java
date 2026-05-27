package com.example.backend.service;

import com.example.backend.client.WeatherClient;
import com.example.backend.dto.GeocodingApiResponse;
import com.example.backend.dto.GeocodingResponse;
import com.example.backend.dto.WeatherApiResponse;
import com.example.backend.dto.WeatherResponse;
import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class WeatherService {

    private final WeatherClient weatherClient;

    public WeatherService(WeatherClient weatherClient) {
        this.weatherClient = weatherClient;
    }

    public WeatherResponse getWeatherByCity(String city) {
        // Step 1: Get coordinates from city name
        GeocodingApiResponse geocodingResponse = weatherClient.getCoordinates(city);
        
        if (geocodingResponse.getResults() == null || geocodingResponse.getResults().isEmpty()) {
            throw new ResourceNotFoundException("City not found: " + city);
        }

        GeocodingResponse location = geocodingResponse.getResults().get(0);
        double latitude = location.getLatitude();
        double longitude = location.getLongitude();
        String cityName = location.getName();

        // Step 2: Get weather data using coordinates
        WeatherApiResponse weatherData = weatherClient.getWeather(latitude, longitude);

        if (weatherData.getCurrent() == null) {
            throw new ResourceNotFoundException("Weather data not available for: " + city);
        }

        // Step 3: Transform to response DTO
        WeatherResponse response = new WeatherResponse();
        response.setCity(cityName);
        response.setTemperature(weatherData.getCurrent().getTemperature());
        response.setHumidity(weatherData.getCurrent().getHumidity());
        response.setWindSpeed(weatherData.getCurrent().getWindSpeed());
        response.setDescription(getWeatherDescription(weatherData.getCurrent().getWeatherCode()));
        response.setLatitude(latitude);
        response.setLongitude(longitude);

        return response;
    }

    private String getWeatherDescription(int weatherCode) {
        // WMO Weather interpretation codes
        return switch (weatherCode) {
            case 0 -> "Clear sky";
            case 1, 2, 3 -> "Mainly clear, partly cloudy, and overcast";
            case 45, 48 -> "Fog";
            case 51, 53, 55 -> "Drizzle";
            case 56, 57 -> "Freezing Drizzle";
            case 61, 63, 65 -> "Rain";
            case 66, 67 -> "Freezing Rain";
            case 71, 73, 75 -> "Snow fall";
            case 77 -> "Snow grains";
            case 80, 81, 82 -> "Rain showers";
            case 85, 86 -> "Snow showers";
            case 95 -> "Thunderstorm";
            case 96, 99 -> "Thunderstorm with slight and heavy hail";
            default -> "Unknown";
        };
    }
}
