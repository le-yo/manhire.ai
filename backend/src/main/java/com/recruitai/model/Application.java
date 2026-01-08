package com.recruitai.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Document(collection = "applications")
public class Application {
    
    @Id
    private String id;
    
    @Field("tenant_id")
    private String tenantId;
    
    @Field("job_listing_id")
    private String jobListingId;
    
    @Field("candidate_name")
    private String candidateName;
    
    private String candidateEmail;
    
    @Field("candidate_phone")
    private String candidatePhone;
    
    @Field("cover_letter")
    private String coverLetter;
    
    @Field("cv_file_path")
    private String cvFilePath;
    
    @Field("cover_letter_file_path")
    private String coverLetterFilePath;
    
    private ApplicationStatus status;
    
    @Field("ai_score")
    private Double aiScore;
    
    @Field("ai_analysis")
    private String aiAnalysis;
    
    @Field("ai_feedback")
    private Map<String, Object> aiFeedback;
    
    @Field("applied_at")
    private LocalDateTime appliedAt;
    
    @Field("updated_at")
    private LocalDateTime updatedAt;
    
    @Field("reviewed_at")
    private LocalDateTime reviewedAt;
    
    @Field("reviewed_by")
    private String reviewedBy;
    
    @Field("interview_scheduled_at")
    private LocalDateTime interviewScheduledAt;
    
    @Field("interview_notes")
    private String interviewNotes;
    
    @Field("rejection_reason")
    private String rejectionReason;
    
    @Field("candidate_skills")
    private List<String> candidateSkills;
    
    @Field("years_of_experience")
    private Integer yearsOfExperience;
    
    @Field("current_salary")
    private Double currentSalary;
    
    @Field("expected_salary")
    private Double expectedSalary;
    
    @Field("notice_period")
    private String noticePeriod;
    
    @Field("linkedin_profile")
    private String linkedinProfile;
    
    @Field("portfolio_url")
    private String portfolioUrl;

    // Constructors
    public Application() {}

    public Application(String tenantId, String jobListingId, String candidateName, 
                      String candidateEmail, String candidatePhone, String coverLetter) {
        this.tenantId = tenantId;
        this.jobListingId = jobListingId;
        this.candidateName = candidateName;
        this.candidateEmail = candidateEmail;
        this.candidatePhone = candidatePhone;
        this.coverLetter = coverLetter;
        this.status = ApplicationStatus.SUBMITTED;
        this.appliedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTenantId() { return tenantId; }
    public void setTenantId(String tenantId) { this.tenantId = tenantId; }

    public String getJobListingId() { return jobListingId; }
    public void setJobListingId(String jobListingId) { this.jobListingId = jobListingId; }

    public String getCandidateName() { return candidateName; }
    public void setCandidateName(String candidateName) { this.candidateName = candidateName; }

    public String getCandidateEmail() { return candidateEmail; }
    public void setCandidateEmail(String candidateEmail) { this.candidateEmail = candidateEmail; }

    public String getCandidatePhone() { return candidatePhone; }
    public void setCandidatePhone(String candidatePhone) { this.candidatePhone = candidatePhone; }

    public String getCoverLetter() { return coverLetter; }
    public void setCoverLetter(String coverLetter) { this.coverLetter = coverLetter; }

    public String getCvFilePath() { return cvFilePath; }
    public void setCvFilePath(String cvFilePath) { this.cvFilePath = cvFilePath; }

    public String getCoverLetterFilePath() { return coverLetterFilePath; }
    public void setCoverLetterFilePath(String coverLetterFilePath) { this.coverLetterFilePath = coverLetterFilePath; }

    public ApplicationStatus getStatus() { return status; }
    public void setStatus(ApplicationStatus status) { this.status = status; }

    public Double getAiScore() { return aiScore; }
    public void setAiScore(Double aiScore) { this.aiScore = aiScore; }

    public String getAiAnalysis() { return aiAnalysis; }
    public void setAiAnalysis(String aiAnalysis) { this.aiAnalysis = aiAnalysis; }

    public Map<String, Object> getAiFeedback() { return aiFeedback; }
    public void setAiFeedback(Map<String, Object> aiFeedback) { this.aiFeedback = aiFeedback; }

    public LocalDateTime getAppliedAt() { return appliedAt; }
    public void setAppliedAt(LocalDateTime appliedAt) { this.appliedAt = appliedAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }

    public String getReviewedBy() { return reviewedBy; }
    public void setReviewedBy(String reviewedBy) { this.reviewedBy = reviewedBy; }

    public LocalDateTime getInterviewScheduledAt() { return interviewScheduledAt; }
    public void setInterviewScheduledAt(LocalDateTime interviewScheduledAt) { this.interviewScheduledAt = interviewScheduledAt; }

    public String getInterviewNotes() { return interviewNotes; }
    public void setInterviewNotes(String interviewNotes) { this.interviewNotes = interviewNotes; }

    public String getRejectionReason() { return rejectionReason; }
    public void setRejectionReason(String rejectionReason) { this.rejectionReason = rejectionReason; }

    public List<String> getCandidateSkills() { return candidateSkills; }
    public void setCandidateSkills(List<String> candidateSkills) { this.candidateSkills = candidateSkills; }

    public Integer getYearsOfExperience() { return yearsOfExperience; }
    public void setYearsOfExperience(Integer yearsOfExperience) { this.yearsOfExperience = yearsOfExperience; }

    public Double getCurrentSalary() { return currentSalary; }
    public void setCurrentSalary(Double currentSalary) { this.currentSalary = currentSalary; }

    public Double getExpectedSalary() { return expectedSalary; }
    public void setExpectedSalary(Double expectedSalary) { this.expectedSalary = expectedSalary; }

    public String getNoticePeriod() { return noticePeriod; }
    public void setNoticePeriod(String noticePeriod) { this.noticePeriod = noticePeriod; }

    public String getLinkedinProfile() { return linkedinProfile; }
    public void setLinkedinProfile(String linkedinProfile) { this.linkedinProfile = linkedinProfile; }

    public String getPortfolioUrl() { return portfolioUrl; }
    public void setPortfolioUrl(String portfolioUrl) { this.portfolioUrl = portfolioUrl; }

    // Enums
    public enum ApplicationStatus {
        SUBMITTED, PENDING, UNDER_REVIEW, REVIEWED, SHORTLISTED, INTERVIEW_SCHEDULED, 
        INTERVIEWED, OFFER_EXTENDED, HIRED, REJECTED, WITHDRAWN
    }

    // Nested class for AI Analysis
    public static class AIAnalysis {
        private Double score;
        private String summary;
        private String strengths;
        private String weaknesses;
        private String recommendation;
        private Map<String, Object> skillsMatch;
        private Map<String, Object> experienceMatch;

        public AIAnalysis() {}

        public AIAnalysis(Double score, String summary, String strengths, String weaknesses, String recommendation) {
            this.score = score;
            this.summary = summary;
            this.strengths = strengths;
            this.weaknesses = weaknesses;
            this.recommendation = recommendation;
        }

        // Getters and Setters
        public Double getScore() { return score; }
        public void setScore(Double score) { this.score = score; }

        public String getSummary() { return summary; }
        public void setSummary(String summary) { this.summary = summary; }

        public String getStrengths() { return strengths; }
        public void setStrengths(String strengths) { this.strengths = strengths; }

        public String getWeaknesses() { return weaknesses; }
        public void setWeaknesses(String weaknesses) { this.weaknesses = weaknesses; }

        public String getRecommendation() { return recommendation; }
        public void setRecommendation(String recommendation) { this.recommendation = recommendation; }

        public Map<String, Object> getSkillsMatch() { return skillsMatch; }
        public void setSkillsMatch(Map<String, Object> skillsMatch) { this.skillsMatch = skillsMatch; }

        public Map<String, Object> getExperienceMatch() { return experienceMatch; }
        public void setExperienceMatch(Map<String, Object> experienceMatch) { this.experienceMatch = experienceMatch; }
    }

    // Additional method for setting application status
    public void setApplicationStatus(ApplicationStatus status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }
}
