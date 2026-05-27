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

        return countries;
    }
}
