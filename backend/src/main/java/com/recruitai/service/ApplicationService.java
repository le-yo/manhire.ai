package com.recruitai.service;

import com.recruitai.config.TenantContext;
import com.recruitai.model.Application;
import com.recruitai.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private TenantContext tenantContext;

    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private N8NIntegrationService n8nIntegrationService;

    public List<Application> getAllApplications() {
        String tenantId = tenantContext.getTenantId();
        return applicationRepository.findByTenantIdOrderByAiScoreDesc(tenantId);
    }

    public List<Application> getApplicationsByJobListing(String jobListingId) {
        String tenantId = tenantContext.getTenantId();
        return applicationRepository.findByTenantIdAndJobListingId(tenantId, jobListingId);
    }

    public Optional<Application> getApplicationById(String id) {
        String tenantId = tenantContext.getTenantId();
        return applicationRepository.findByIdAndTenantId(id, tenantId);
    }

    public Application createApplication(String jobListingId, String candidateName, 
                                       String candidateEmail, String candidatePhone,
                                       MultipartFile cvFile, MultipartFile coverLetterFile) {
        String tenantId = tenantContext.getTenantId();
        
        Application application = new Application(tenantId, jobListingId, candidateName, candidateEmail, candidatePhone, "");
        
        // Store files
        if (cvFile != null && !cvFile.isEmpty()) {
            String cvPath = fileStorageService.storeFile(cvFile, tenantId, "cv");
            application.setCvFilePath(cvPath);
        }
        
        if (coverLetterFile != null && !coverLetterFile.isEmpty()) {
            String coverLetterPath = fileStorageService.storeFile(coverLetterFile, tenantId, "cover-letter");
            application.setCoverLetterFilePath(coverLetterPath);
        }
        
        Application savedApplication = applicationRepository.save(application);
        
        // Trigger N8N workflow for AI analysis
        n8nIntegrationService.triggerCandidateAnalysis(savedApplication);
        
        return savedApplication;
    }

    public Application updateApplicationStatus(String id, Application.ApplicationStatus status, String reviewerId) {
        String tenantId = tenantContext.getTenantId();
        Optional<Application> existingApp = applicationRepository.findByIdAndTenantId(id, tenantId);
        
        if (existingApp.isPresent()) {
            Application application = existingApp.get();
            application.setApplicationStatus(status);
            application.setReviewedBy(reviewerId);
            application.setReviewedAt(LocalDateTime.now());
            application.setUpdatedAt(LocalDateTime.now());
            
            return applicationRepository.save(application);
        }
        
        throw new RuntimeException("Application not found");
    }

    public Application updateAIAnalysis(String id, Double aiScore, Application.AIAnalysis aiAnalysis) {
        String tenantId = tenantContext.getTenantId();
        Optional<Application> existingApp = applicationRepository.findByIdAndTenantId(id, tenantId);
        
        if (existingApp.isPresent()) {
            Application application = existingApp.get();
            application.setAiScore(aiScore);
            // Store AI analysis as string for now - you can enhance this later
            application.setAiAnalysis(aiAnalysis.getSummary());
            application.setUpdatedAt(LocalDateTime.now());
            
            return applicationRepository.save(application);
        }
        
        throw new RuntimeException("Application not found");
    }

    public List<Application> getTopCandidates(int limit) {
        String tenantId = tenantContext.getTenantId();
        List<Application> allApplications = applicationRepository.findByTenantIdOrderByAiScoreDesc(tenantId);
        return allApplications.stream().limit(limit).toList();
    }

    public long getApplicationStats(Application.ApplicationStatus status) {
        String tenantId = tenantContext.getTenantId();
        return applicationRepository.countByTenantIdAndStatus(tenantId, status);
    }

    public void deleteApplication(String id) {
        String tenantId = tenantContext.getTenantId();
        Optional<Application> application = applicationRepository.findByIdAndTenantId(id, tenantId);
        
        if (application.isPresent()) {
            // Delete associated files
            Application app = application.get();
            if (app.getCvFilePath() != null) {
                fileStorageService.deleteFile(app.getCvFilePath());
            }
            if (app.getCoverLetterFilePath() != null) {
                fileStorageService.deleteFile(app.getCoverLetterFilePath());
            }
            
            applicationRepository.delete(app);
        } else {
            throw new RuntimeException("Application not found");
        }
    }
}
