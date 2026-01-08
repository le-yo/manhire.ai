package com.recruitai.service;

import com.recruitai.config.TenantContext;
import com.recruitai.model.User;
import com.recruitai.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TenantContext tenantContext;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<User> getAllUsers() {
        String tenantId = tenantContext.getTenantId();
        return userRepository.findByTenantId(tenantId);
    }

    public Optional<User> getUserById(String id) {
        String tenantId = tenantContext.getTenantId();
        return userRepository.findByIdAndTenantId(id, tenantId);
    }

    public Optional<User> getUserByEmail(String email) {
        String tenantId = tenantContext.getTenantId();
        return userRepository.findByEmailAndTenantId(email, tenantId);
    }

    public User createUser(User user) {
        String tenantId = tenantContext.getTenantId();
        
        // Check if user already exists
        if (userRepository.existsByEmailAndTenantId(user.getEmail(), tenantId)) {
            throw new RuntimeException("User with this email already exists");
        }
        
        user.setTenantId(tenantId);
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());
        user.setStatus(User.UserStatus.ACTIVE);
        user.setEmailVerified(false);
        
        return userRepository.save(user);
    }

    public User updateUser(String id, User userDetails) {
        String tenantId = tenantContext.getTenantId();
        Optional<User> existingUser = userRepository.findByIdAndTenantId(id, tenantId);
        
        if (existingUser.isPresent()) {
            User user = existingUser.get();
            user.setFirstName(userDetails.getFirstName());
            user.setLastName(userDetails.getLastName());
            user.setPhoneNumber(userDetails.getPhoneNumber());
            user.setJobTitle(userDetails.getJobTitle());
            user.setDepartment(userDetails.getDepartment());
            user.setCompany(userDetails.getCompany());
            user.setUpdatedAt(LocalDateTime.now());
            
            // Only update role if user has permission (implement role-based logic)
            if (userDetails.getRole() != null) {
                user.setRole(userDetails.getRole());
            }
            
            return userRepository.save(user);
        }
        
        throw new RuntimeException("User not found");
    }

    public User updateUserPassword(String id, String newPassword) {
        String tenantId = tenantContext.getTenantId();
        Optional<User> existingUser = userRepository.findByIdAndTenantId(id, tenantId);
        
        if (existingUser.isPresent()) {
            User user = existingUser.get();
            user.setPassword(passwordEncoder.encode(newPassword));
            user.setUpdatedAt(LocalDateTime.now());
            return userRepository.save(user);
        }
        
        throw new RuntimeException("User not found");
    }

    public void deleteUser(String id) {
        String tenantId = tenantContext.getTenantId();
        Optional<User> user = userRepository.findByIdAndTenantId(id, tenantId);
        
        if (user.isPresent()) {
            userRepository.delete(user.get());
        } else {
            throw new RuntimeException("User not found");
        }
    }

    public User updateUserStatus(String id, User.UserStatus status) {
        String tenantId = tenantContext.getTenantId();
        Optional<User> existingUser = userRepository.findByIdAndTenantId(id, tenantId);
        
        if (existingUser.isPresent()) {
            User user = existingUser.get();
            user.setStatus(status);
            user.setUpdatedAt(LocalDateTime.now());
            return userRepository.save(user);
        }
        
        throw new RuntimeException("User not found");
    }

    public void updateLastLogin(String userId) {
        String tenantId = tenantContext.getTenantId();
        Optional<User> existingUser = userRepository.findByIdAndTenantId(userId, tenantId);
        
        if (existingUser.isPresent()) {
            User user = existingUser.get();
            user.setLastLogin(LocalDateTime.now());
            userRepository.save(user);
        }
    }

    public List<User> searchUsers(String searchTerm) {
        String tenantId = tenantContext.getTenantId();
        return userRepository.findByTenantIdAndNameOrEmailContainingIgnoreCase(tenantId, searchTerm);
    }

    public List<User> getUsersByRole(User.UserRole role) {
        String tenantId = tenantContext.getTenantId();
        return userRepository.findByTenantIdAndRole(tenantId, role);
    }

    public long getUserStats(User.UserRole role) {
        String tenantId = tenantContext.getTenantId();
        return userRepository.countByTenantIdAndRole(tenantId, role);
    }

    public long getUserStatusStats(User.UserStatus status) {
        String tenantId = tenantContext.getTenantId();
        return userRepository.countByTenantIdAndStatus(tenantId, status);
    }
}
