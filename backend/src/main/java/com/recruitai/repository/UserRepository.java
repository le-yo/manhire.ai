package com.recruitai.repository;

import com.recruitai.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    
    Optional<User> findByEmail(String email);
    
    Optional<User> findByEmailAndTenantId(String email, String tenantId);
    
    List<User> findByTenantId(String tenantId);
    
    List<User> findByTenantIdAndRole(String tenantId, User.UserRole role);
    
    List<User> findByTenantIdAndStatus(String tenantId, User.UserStatus status);
    
    Optional<User> findByIdAndTenantId(String id, String tenantId);
    
    @Query("{ 'tenantId': ?0, 'company': ?1 }")
    List<User> findByTenantIdAndCompany(String tenantId, String company);
    
    @Query("{ 'tenantId': ?0, '$or': [{'firstName': { $regex: ?1, $options: 'i' }}, {'lastName': { $regex: ?1, $options: 'i' }}, {'email': { $regex: ?1, $options: 'i' }}] }")
    List<User> findByTenantIdAndNameOrEmailContainingIgnoreCase(String tenantId, String searchTerm);
    
    boolean existsByEmail(String email);
    
    boolean existsByEmailAndTenantId(String email, String tenantId);
    
    long countByTenantIdAndRole(String tenantId, User.UserRole role);
    
    long countByTenantIdAndStatus(String tenantId, User.UserStatus status);
}
