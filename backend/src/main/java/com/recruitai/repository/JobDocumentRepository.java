package com.recruitai.repository;

import com.recruitai.model.JobDocument;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobDocumentRepository extends MongoRepository<JobDocument, String> {
    
    List<JobDocument> findByJobListingId(String jobListingId);
    
    List<JobDocument> findByTenantId(String tenantId);
    
    Optional<JobDocument> findByIdAndTenantId(String id, String tenantId);
    
    void deleteByJobListingId(String jobListingId);
}
