package com.recruitai.service;

import com.recruitai.config.TenantContext;
import com.recruitai.model.JobListing;
import com.recruitai.model.User;
import com.recruitai.repository.JobListingRepository;
import com.recruitai.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import jakarta.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class JobListingService {

    @Autowired
    private JobListingRepository jobListingRepository;

    @Autowired
    private TenantContext tenantContext;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AuthService authService;

    public List<JobListing> getAllJobListings() {
        String tenantId = tenantContext.getTenantId();
        return jobListingRepository.findByTenantId(tenantId);
    }

    public List<JobListing> getActiveJobListings() {
        String tenantId = tenantContext.getTenantId();
        return jobListingRepository.findByTenantIdAndStatus(tenantId, JobListing.JobStatus.ACTIVE);
    }
    
    // Public endpoint for candidates to see all active jobs from all companies
    public List<JobListing> getAllActiveJobListingsPublic() {
        return jobListingRepository.findByStatus(JobListing.JobStatus.ACTIVE);
    }

    public Optional<JobListing> getJobListingById(String id) {
        String tenantId = tenantContext.getTenantId();
        return jobListingRepository.findByIdAndTenantId(id, tenantId);
    }

    public JobListing createJobListing(JobListing jobListing) {
        String tenantId = tenantContext.getTenantId();
        jobListing.setTenantId(tenantId);
        
        // Get company name from the authenticated user
        String companyName = getCompanyNameFromToken();
        if (companyName != null && !companyName.isEmpty()) {
            jobListing.setCompany(companyName);
        }
        
        jobListing.setCreatedAt(LocalDateTime.now());
        jobListing.setUpdatedAt(LocalDateTime.now());
        return jobListingRepository.save(jobListing);
    }
    
    private String getCompanyNameFromToken() {
        try {
            ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            if (attributes != null) {
                HttpServletRequest request = attributes.getRequest();
                String authHeader = request.getHeader("Authorization");
                
                if (authHeader != null && authHeader.startsWith("Bearer ")) {
                    String token = authHeader.substring(7);
                    String userId = authService.extractUserId(token);
                    
                    Optional<User> userOpt = userRepository.findById(userId);
                    if (userOpt.isPresent()) {
                        return userOpt.get().getCompany();
                    }
                }
            }
        } catch (Exception e) {
            // Log error but don't fail the job creation
            System.err.println("Failed to extract company name from token: " + e.getMessage());
        }
        return null;
    }

    public JobListing updateJobListing(String id, JobListing jobListing) {
        String tenantId = tenantContext.getTenantId();
        Optional<JobListing> existingJob = jobListingRepository.findByIdAndTenantId(id, tenantId);
        
        if (existingJob.isPresent()) {
            JobListing job = existingJob.get();
            job.setTitle(jobListing.getTitle());
            job.setDepartment(jobListing.getDepartment());
            job.setLocation(jobListing.getLocation());
            job.setDescription(jobListing.getDescription());
            job.setRequirements(jobListing.getRequirements());
            job.setBenefits(jobListing.getBenefits());
            job.setType(jobListing.getType());
            job.setStatus(jobListing.getStatus());
            job.setApplicationDeadline(jobListing.getApplicationDeadline());
            job.setSalaryRange(jobListing.getSalaryRange());
            job.setRequiredSkills(jobListing.getRequiredSkills());
            job.setPreferredSkills(jobListing.getPreferredSkills());
            job.setExperienceLevel(jobListing.getExperienceLevel());
            job.setUpdatedAt(LocalDateTime.now());
            
            return jobListingRepository.save(job);
        }
        
        throw new RuntimeException("Job listing not found");
    }

    public void deleteJobListing(String id) {
        String tenantId = tenantContext.getTenantId();
        Optional<JobListing> job = jobListingRepository.findByIdAndTenantId(id, tenantId);
        
        if (job.isPresent()) {
            jobListingRepository.delete(job.get());
        } else {
            throw new RuntimeException("Job listing not found");
        }
    }

    public List<JobListing> searchJobListings(String query) {
        String tenantId = tenantContext.getTenantId();
        return jobListingRepository.findByTenantIdAndTitleContainingIgnoreCase(tenantId, query);
    }

    public long getJobListingStats(JobListing.JobStatus status) {
        String tenantId = tenantContext.getTenantId();
        return jobListingRepository.countByTenantIdAndStatus(tenantId, status);
    }
}
