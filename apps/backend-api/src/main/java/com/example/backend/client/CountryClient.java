package com.example.backend.client;

import com.example.backend.dto.CountryResponse;
import com.example.backend.exception.ExternalApiException;
import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;


import java.util.List;

@Component
public class CountryClient {

    private final WebClient countryWebClient;

    public CountryClient(WebClient countryWebClient) {
        this.countryWebClient = countryWebClient;
    }

    public List<CountryResponse> getCountryByName(String name) {
        try {
            List<CountryResponse> countries = countryWebClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/name/{name}")
                            .build(name))
                    .retrieve()
                    .bodyToMono(new ParameterizedTypeReference<List<CountryResponse>>() {})
                    .block();
            
            return countries != null ? countries : List.of();
        } catch (WebClientResponseException.NotFound e) {
            throw new ResourceNotFoundException("Country not found: " + name);
        } catch (WebClientResponseException e) {
            throw new ExternalApiException("Failed to fetch country data: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
        } catch (Exception e) {
            throw new ExternalApiException("Error while fetching country data: " + e.getMessage());
        }
    }
}
