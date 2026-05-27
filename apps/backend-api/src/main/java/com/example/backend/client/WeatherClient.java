package com.example.backend.client;

import com.example.backend.dto.GeocodingApiResponse;
import com.example.backend.dto.WeatherApiResponse;
import com.example.backend.exception.ExternalApiException;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

@Component
public class WeatherClient {

    private final WebClient weatherWebClient;
    private final WebClient geocodingWebClient;

    public WeatherClient(WebClient weatherWebClient, WebClient geocodingWebClient) {
        this.weatherWebClient = weatherWebClient;
        this.geocodingWebClient = geocodingWebClient;
    }

    public GeocodingApiResponse getCoordinates(String city) {
        try {
            return geocodingWebClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/search")
                            .queryParam("name", city)
                            .queryParam("count", 1)
                            .build())
                    .retrieve()
                    .bodyToMono(GeocodingApiResponse.class)
                    .block();
        } catch (WebClientResponseException e) {
            throw new ExternalApiException("Failed to fetch coordinates from weather API: " + e.getMessage());
        } catch (Exception e) {
            throw new ExternalApiException("Error while fetching coordinates: " + e.getMessage());
        }
    }

    public WeatherApiResponse getWeather(double latitude, double longitude) {
        try {
            return weatherWebClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/forecast")
                            .queryParam("latitude", latitude)
                            .queryParam("longitude", longitude)
                            .queryParam("current", "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code")
                            .build())
                    .retrieve()
                    .bodyToMono(WeatherApiResponse.class)
                    .block();
        } catch (WebClientResponseException e) {
            throw new ExternalApiException("Failed to fetch weather data: " + e.getMessage());
        } catch (Exception e) {
            throw new ExternalApiException("Error while fetching weather data: " + e.getMessage());
        }
    }
}
