package com.example.backend.dto;

import java.util.List;

public class GeocodingApiResponse {
    private List<GeocodingResponse> results;

    public GeocodingApiResponse() {
    }

    public List<GeocodingResponse> getResults() {
        return results;
    }

    public void setResults(List<GeocodingResponse> results) {
        this.results = results;
    }
}
