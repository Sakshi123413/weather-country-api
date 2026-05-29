package com.example.backend.filter;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.UUID;

/**
 * Request logging filter that adds correlation ID to all requests
 * and logs request/response information for observability.
 */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class RequestLoggingFilter extends OncePerRequestFilter {

    private static final Logger logger = LoggerFactory.getLogger(RequestLoggingFilter.class);
    private static final String CORRELATION_ID_HEADER = "X-Correlation-ID";
    private static final String CORRELATION_ID_MDC = "correlationId";

    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) 
            throws ServletException, IOException {
        
        long startTime = System.currentTimeMillis();
        
        // Generate or extract correlation ID
        String correlationId = request.getHeader(CORRELATION_ID_HEADER);
        if (correlationId == null || correlationId.isEmpty()) {
            correlationId = UUID.randomUUID().toString();
        }
        
        // Add to MDC for logging context
        MDC.put(CORRELATION_ID_MDC, correlationId);
        
        // Add correlation ID to response header
        response.setHeader(CORRELATION_ID_HEADER, correlationId);
        
        try {
            // Log request
            logger.info("Incoming Request: {} {} from {}", 
                       request.getMethod(), 
                       request.getRequestURI(), 
                       request.getRemoteAddr());
            
            // Process request
            filterChain.doFilter(request, response);
            
            // Log response
            long duration = System.currentTimeMillis() - startTime;
            logger.info("Outgoing Response: {} {} - Status: {} - Duration: {}ms",
                       request.getMethod(),
                       request.getRequestURI(),
                       response.getStatus(),
                       duration);
            
        } finally {
            // Clean up MDC
            MDC.remove(CORRELATION_ID_MDC);
        }
    }
}
