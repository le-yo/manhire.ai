package com.recruitai.repository;

import com.recruitai.model.JobListing;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobListingRepository extends MongoRepository<JobListing, String> {
    
    List<JobListing> findByTenantId(String tenantId);
    
    List<JobListing> findByTenantIdAndStatus(String tenantId, JobListing.JobStatus status);
    
    // Public method to get all active jobs across all tenants (for candidates)
    List<JobListing> findByStatus(JobListing.JobStatus status);
    
    List<JobListing> findByTenantIdAndHrManagerId(String tenantId, String hrManagerId);
    
    Optional<JobListing> findByIdAndTenantId(String id, String tenantId);
    
    @Query("{ 'tenantId': ?0, 'title': { $regex: ?1, $options: 'i' } }")
    List<JobListing> findByTenantIdAndTitleContainingIgnoreCase(String tenantId, String title);
    
    @Query("{ 'tenantId': ?0, 'department': ?1 }")
    List<JobListing> findByTenantIdAndDepartment(String tenantId, String department);
    
    long countByTenantIdAndStatus(String tenantId, JobListing.JobStatus status);
}
