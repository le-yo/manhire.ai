package com.recruitai.service;

import com.recruitai.model.User;
import com.recruitai.repository.UserRepository;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UserService userService;

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.expiration}")
    private Long jwtExpiration;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    public Map<String, Object> authenticate(String email, String password, String tenantId) {
        // Find user by email (global search first, then tenant-specific)
        Optional<User> userOpt = userRepository.findByEmail(email);
        
        if (userOpt.isEmpty()) {
            throw new RuntimeException("Invalid credentials");
        }
        
        User user = userOpt.get();
        
        // Verify password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        // Check if user is active
        if (user.getStatus() != User.UserStatus.ACTIVE) {
            throw new RuntimeException("Account is not active");
        }
        
        // For multi-tenant, verify tenant access or set tenant
        if (tenantId != null && !tenantId.equals(user.getTenantId())) {
            throw new RuntimeException("Access denied for this tenant");
        }
        
        // Update last login
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);
        
        // Generate JWT token
        String token = generateToken(user);
        
        // Prepare response
        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("user", sanitizeUser(user));
        response.put("expiresIn", jwtExpiration);
        
        return response;
    }

    public User register(String email, String password, String firstName, String lastName, 
                        String company, User.UserRole role, String tenantId) {
        
        // Check if user already exists
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("User with this email already exists");
        }
        
        // Create new user
        User user = new User(email, password, firstName, lastName, company, role, tenantId);
        user.setPassword(passwordEncoder.encode(password));
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());
        user.setStatus(User.UserStatus.ACTIVE);
        user.setEmailVerified(false);
        
        return userRepository.save(user);
    }

    public String generateToken(User user) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", user.getId());
        claims.put("email", user.getEmail());
        claims.put("tenantId", user.getTenantId());
        claims.put("role", user.getRole().toString());
        claims.put("firstName", user.getFirstName());
        claims.put("lastName", user.getLastName());
        claims.put("company", user.getCompany());
        
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(user.getEmail())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + jwtExpiration))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public Claims validateToken(String token) {
        try {
            return Jwts.parser()
                    .verifyWith(getSigningKey())
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
        } catch (Exception e) {
            throw new RuntimeException("Invalid or expired token");
        }
    }

    public String extractEmail(String token) {
        return validateToken(token).getSubject();
    }

    public String extractTenantId(String token) {
        return validateToken(token).get("tenantId", String.class);
    }

    public String extractUserId(String token) {
        return validateToken(token).get("userId", String.class);
    }

    public boolean isTokenExpired(String token) {
        try {
            return validateToken(token).getExpiration().before(new Date());
        } catch (Exception e) {
            return true;
        }
    }

    public Map<String, Object> refreshToken(String token) {
        try {
            Claims claims = validateToken(token);
            String email = claims.getSubject();
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isEmpty()) {
                throw new RuntimeException("User not found");
            }
            
            User user = userOpt.get();
            String newToken = generateToken(user);
            
            Map<String, Object> response = new HashMap<>();
            response.put("token", newToken);
            response.put("user", sanitizeUser(user));
            response.put("expiresIn", jwtExpiration);
            
            return response;
        } catch (Exception e) {
            throw new RuntimeException("Invalid token for refresh");
        }
    }

    public void changePassword(String userId, String currentPassword, String newPassword) {
        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        
        User user = userOpt.get();
        
        // Verify current password
        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            throw new RuntimeException("Current password is incorrect");
        }
        
        // Update password
        user.setPassword(passwordEncoder.encode(newPassword));
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);
    }

    public void resetPassword(String email, String tenantId) {
        Optional<User> userOpt = userRepository.findByEmailAndTenantId(email, tenantId);
        if (userOpt.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        
        // In a real application, you would:
        // 1. Generate a reset token
        // 2. Send email with reset link
        // 3. Store reset token with expiration
        
        // For now, we'll just throw an exception to indicate the feature needs implementation
        throw new RuntimeException("Password reset functionality not yet implemented");
    }

    private Map<String, Object> sanitizeUser(User user) {
        Map<String, Object> sanitizedUser = new HashMap<>();
        sanitizedUser.put("id", user.getId());
        sanitizedUser.put("email", user.getEmail());
        sanitizedUser.put("firstName", user.getFirstName());
        sanitizedUser.put("lastName", user.getLastName());
        sanitizedUser.put("company", user.getCompany());
        sanitizedUser.put("role", user.getRole().toString());
        sanitizedUser.put("tenantId", user.getTenantId());
        sanitizedUser.put("phoneNumber", user.getPhoneNumber());
        sanitizedUser.put("jobTitle", user.getJobTitle());
        sanitizedUser.put("department", user.getDepartment());
        sanitizedUser.put("status", user.getStatus().toString());
        sanitizedUser.put("emailVerified", user.getEmailVerified());
        sanitizedUser.put("lastLogin", user.getLastLogin());
        sanitizedUser.put("createdAt", user.getCreatedAt());
        // Note: password is intentionally excluded
        return sanitizedUser;
    }
}
