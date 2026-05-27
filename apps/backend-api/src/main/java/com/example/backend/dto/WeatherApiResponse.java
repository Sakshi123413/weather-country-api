package com.example.backend.dto;

public class WeatherApiResponse {
    private WeatherData current;

    public WeatherApiResponse() {
    }

    public WeatherData getCurrent() {
        return current;
    }

    public void setCurrent(WeatherData current) {
        this.current = current;
    }
}
