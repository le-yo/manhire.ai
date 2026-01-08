package com.recruitai.repository;

import com.recruitai.model.Application;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends MongoRepository<Application, String> {
    
    List<Application> findByTenantId(String tenantId);
    
    List<Application> findByTenantIdAndJobListingId(String tenantId, String jobListingId);
    
    List<Application> findByTenantIdAndStatus(String tenantId, Application.ApplicationStatus status);
    
    Optional<Application> findByIdAndTenantId(String id, String tenantId);
    
    @Query("{ 'tenantId': ?0, 'candidateEmail': ?1 }")
    List<Application> findByTenantIdAndCandidateEmail(String tenantId, String candidateEmail);
    
    @Query("{ 'tenantId': ?0, 'aiScore': { $gte: ?1 } }")
    List<Application> findByTenantIdAndAiScoreGreaterThanEqual(String tenantId, Double minScore);
    
    @Query(value = "{ 'tenantId': ?0 }", sort = "{ 'aiScore': -1 }")
    List<Application> findByTenantIdOrderByAiScoreDesc(String tenantId);
    
    long countByTenantIdAndStatus(String tenantId, Application.ApplicationStatus status);
    
    long countByTenantIdAndJobListingId(String tenantId, String jobListingId);
}
