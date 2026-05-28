package com.example.backend.service;

import com.example.backend.client.CountryClient;
import com.example.backend.dto.CountryResponse;
import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CountryService {

    private final CountryClient countryClient;

    public CountryService(CountryClient countryClient) {
        this.countryClient = countryClient;
    }

    public List<CountryResponse> getCountryByName(String name) {
        List<CountryResponse> countries = countryClient.getCountryByName(name);
        
        if (countries.isEmpty()) {
            throw new ResourceNotFoundException("Country not found: " + name);
        }

        // Validate exact match (case-insensitive)
        List<CountryResponse> exactMatches = countries.stream()
            .filter(country -> {
                String commonName = country.getName().getCommon();
                String officialName = country.getName().getOfficial();
                
                return commonName != null && commonName.equalsIgnoreCase(name) ||
                       officialName != null && officialName.equalsIgnoreCase(name);
            })
            .toList();

        if (exactMatches.isEmpty()) {
            throw new ResourceNotFoundException("Country not found: " + name + ". Please provide a valid country name.");
        }

        return exactMatches;
    }
}
