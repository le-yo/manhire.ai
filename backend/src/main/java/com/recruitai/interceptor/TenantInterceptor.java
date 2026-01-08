package com.recruitai.interceptor;

import com.recruitai.config.TenantContext;
import com.recruitai.service.AuthService;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class TenantInterceptor implements HandlerInterceptor {

    @Autowired
    private TenantContext tenantContext;

    @Autowired
    private AuthService authService;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String method = request.getMethod();
        String uri = request.getRequestURI();
        
        System.out.println("TenantInterceptor - " + method + " " + uri);
        
        // Skip tenant extraction for OPTIONS requests (CORS preflight)
        if ("OPTIONS".equals(method)) {
            System.out.println("Skipping tenant extraction for OPTIONS request");
            return true;
        }
        
        // Extract JWT token from Authorization header
        String authHeader = request.getHeader("Authorization");
        
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            
            try {
                // Extract tenantId from JWT token
                String tenantId = authService.extractTenantId(token);
                
                if (tenantId != null && !tenantId.isEmpty()) {
                    tenantContext.setTenantId(tenantId);
                    System.out.println("Tenant ID set: " + tenantId);
                } else {
                    System.out.println("No tenant ID found in token");
                }
            } catch (Exception e) {
                // Token validation failed - let security filter handle it
                System.err.println("Token validation failed: " + e.getMessage());
                tenantContext.clear();
            }
        } else {
            System.out.println("No Authorization header found");
        }
        
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        tenantContext.clear();
    }
}
