package com.recruitai.controller;

import com.recruitai.model.JobListing;
import com.recruitai.service.JobListingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(
    originPatterns = "*",
    methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS},
    allowedHeaders = "*",
    allowCredentials = "true"
)
public class JobListingController {

    @Autowired
    private JobListingService jobListingService;

    @GetMapping
    public ResponseEntity<List<JobListing>> getAllJobListings() {
        List<JobListing> jobs = jobListingService.getAllJobListings();
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/active")
    public ResponseEntity<List<JobListing>> getActiveJobListings() {
        List<JobListing> jobs = jobListingService.getActiveJobListings();
        return ResponseEntity.ok(jobs);
    }
    
    // Public endpoint for candidates to browse all active jobs from all companies
    @GetMapping("/public/active")
    public ResponseEntity<List<JobListing>> getAllActiveJobListingsPublic() {
        List<JobListing> jobs = jobListingService.getAllActiveJobListingsPublic();
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobListing> getJobListingById(@PathVariable String id) {
        Optional<JobListing> job = jobListingService.getJobListingById(id);
        return job.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<JobListing> createJobListing(@RequestBody JobListing jobListing) {
        try {
            JobListing createdJob = jobListingService.createJobListing(jobListing);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdJob);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateJobListing(@PathVariable String id, @RequestBody JobListing jobListing) {
        try {
            System.out.println("PUT request received for job ID: " + id);
            System.out.println("Job data: " + jobListing.getTitle() + ", Type: " + jobListing.getType() + ", Status: " + jobListing.getStatus());
            JobListing updatedJob = jobListingService.updateJobListing(id, jobListing);
            return ResponseEntity.ok(updatedJob);
        } catch (IllegalArgumentException e) {
            System.err.println("Validation error: " + e.getMessage());
            return ResponseEntity.badRequest().body(new ErrorResponse("Invalid data: " + e.getMessage()));
        } catch (RuntimeException e) {
            System.err.println("Error updating job: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.notFound().build();
        }
    }
    
    // Simple error response class
    private static class ErrorResponse {
        private String error;
        
        public ErrorResponse(String error) {
            this.error = error;
        }
        
        public String getError() {
            return error;
        }
    }
    
    @RequestMapping(value = "/{id}", method = RequestMethod.OPTIONS)
    public ResponseEntity<?> handleOptions() {
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJobListing(@PathVariable String id) {
        try {
            jobListingService.deleteJobListing(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/search")
    public ResponseEntity<List<JobListing>> searchJobListings(@RequestParam String query) {
        List<JobListing> jobs = jobListingService.searchJobListings(query);
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/stats")
    public ResponseEntity<Object> getJobListingStats() {
        return ResponseEntity.ok(new Object() {
            public final long active = jobListingService.getJobListingStats(JobListing.JobStatus.ACTIVE);
            public final long draft = jobListingService.getJobListingStats(JobListing.JobStatus.DRAFT);
            public final long closed = jobListingService.getJobListingStats(JobListing.JobStatus.CLOSED);
        });
    }
}
