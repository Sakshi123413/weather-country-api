package com.example.backend.config;

import org.springframework.boot.actuate.health.Health;
import org.springframework.boot.actuate.health.HealthIndicator;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Metrics and Health Check Configuration
 */
@Configuration
public class MetricsConfig {

    /**
     * Custom health indicator for application-specific health checks
     */
    @Bean
    public HealthIndicator applicationHealthIndicator() {
        return new HealthIndicator() {
            @Override
            public Health health() {
                return Health.up()
                    .withDetail("application", "backend-api")
                    .withDetail("version", "1.0.0")
                    .build();
            }
        };
    }
}
