package com.recruitai.controller;

import com.recruitai.model.Application;
import com.recruitai.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(originPatterns = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        List<Application> applications = applicationService.getAllApplications();
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/job/{jobListingId}")
    public ResponseEntity<List<Application>> getApplicationsByJobListing(@PathVariable String jobListingId) {
        List<Application> applications = applicationService.getApplicationsByJobListing(jobListingId);
        return ResponseEntity.ok(applications);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Application> getApplicationById(@PathVariable String id) {
        Optional<Application> application = applicationService.getApplicationById(id);
        return application.map(ResponseEntity::ok)
                         .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Application> createApplication(
            @RequestParam String jobListingId,
            @RequestParam String candidateName,
            @RequestParam String candidateEmail,
            @RequestParam String candidatePhone,
            @RequestParam(required = false) MultipartFile cvFile,
            @RequestParam(required = false) MultipartFile coverLetterFile) {
        try {
            Application application = applicationService.createApplication(
                jobListingId, candidateName, candidateEmail, candidatePhone, cvFile, coverLetterFile);
            return ResponseEntity.status(HttpStatus.CREATED).body(application);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Application> updateApplicationStatus(
            @PathVariable String id,
            @RequestParam Application.ApplicationStatus status,
            @RequestParam String reviewerId) {
        try {
            Application application = applicationService.updateApplicationStatus(id, status, reviewerId);
            return ResponseEntity.ok(application);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}/ai-analysis")
    public ResponseEntity<Application> updateAIAnalysis(
            @PathVariable String id,
            @RequestParam Double aiScore,
            @RequestBody Application.AIAnalysis aiAnalysis) {
        try {
            Application application = applicationService.updateAIAnalysis(id, aiScore, aiAnalysis);
            return ResponseEntity.ok(application);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/top-candidates")
    public ResponseEntity<List<Application>> getTopCandidates(@RequestParam(defaultValue = "10") int limit) {
        List<Application> topCandidates = applicationService.getTopCandidates(limit);
        return ResponseEntity.ok(topCandidates);
    }

    @GetMapping("/stats")
    public ResponseEntity<Object> getApplicationStats() {
        return ResponseEntity.ok(new Object() {
            public final long pending = applicationService.getApplicationStats(Application.ApplicationStatus.PENDING);
            public final long reviewed = applicationService.getApplicationStats(Application.ApplicationStatus.REVIEWED);
            public final long shortlisted = applicationService.getApplicationStats(Application.ApplicationStatus.SHORTLISTED);
            public final long rejected = applicationService.getApplicationStats(Application.ApplicationStatus.REJECTED);
            public final long hired = applicationService.getApplicationStats(Application.ApplicationStatus.HIRED);
        });
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(@PathVariable String id) {
        try {
            applicationService.deleteApplication(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
