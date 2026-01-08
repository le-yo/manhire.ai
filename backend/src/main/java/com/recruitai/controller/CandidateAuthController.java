package com.recruitai.controller;

import com.recruitai.model.User;
import com.recruitai.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/candidate/auth")
@CrossOrigin(originPatterns = "*")
public class CandidateAuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> registerCandidate(@RequestBody CandidateRegisterRequest request) {
        try {
            // For candidates, we don't need a company or tenant ID initially
            // They will be associated with tenants when they apply for jobs
            String candidateTenantId = "candidate_" + System.currentTimeMillis();
            
            User user = authService.register(
                request.getEmail(),
                request.getPassword(),
                request.getFirstName(),
                request.getLastName(),
                null, // No company for candidates
                User.UserRole.CANDIDATE,
                candidateTenantId
            );
            
            // Automatically log in the candidate after registration
            Map<String, Object> response = authService.authenticate(
                request.getEmail(),
                request.getPassword(),
                candidateTenantId
            );
            
            response.put("message", "Candidate registered successfully");
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginCandidate(@RequestBody CandidateLoginRequest request) {
        try {
            // Find the candidate by email first to get their tenant ID
            Map<String, Object> response = authService.authenticate(
                request.getEmail(),
                request.getPassword(),
                null // Allow null tenant for candidates
            );
            
            // Verify the user is a candidate
            @SuppressWarnings("unchecked")
            Map<String, Object> user = (Map<String, Object>) response.get("user");
            String role = (String) user.get("role");
            
            if (!"CANDIDATE".equals(role)) {
                Map<String, String> error = new HashMap<>();
                error.put("error", "Invalid credentials. Please use the HR login page.");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
            }
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
    }

    // Request DTOs
    public static class CandidateRegisterRequest {
        private String email;
        private String password;
        private String firstName;
        private String lastName;
        private String phoneNumber;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    }

    public static class CandidateLoginRequest {
        private String email;
        private String password;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }
}
