package com.example.backend.controller;

import com.example.backend.dto.CountryResponse;
import com.example.backend.service.CountryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/country")
public class CountryController {

    private final CountryService countryService;

    public CountryController(CountryService countryService) {
        this.countryService = countryService;
    }

    @GetMapping("/{name}")
    public ResponseEntity<List<CountryResponse>> getCountry(@PathVariable String name) {
        List<CountryResponse> countries = countryService.getCountryByName(name);
        return ResponseEntity.ok(countries);
    }
}
