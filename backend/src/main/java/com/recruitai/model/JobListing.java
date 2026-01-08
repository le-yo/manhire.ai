package com.recruitai.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "job_listings")
public class JobListing {
    
    @Id
    private String id;
    
    @Field("tenant_id")
    private String tenantId;
    
    private String title;
    private String company;
    private String department;
    private String location;
    private String description;
    private String requirements;
    private String benefits;
    private JobType type;
    private JobStatus status;
    private String hrManagerId;
    
    @Field("created_at")
    private LocalDateTime createdAt;
    
    @Field("updated_at")
    private LocalDateTime updatedAt;
    
    @Field("application_deadline")
    private LocalDateTime applicationDeadline;
    
    @Field("salary_range")
    private SalaryRange salaryRange;
    
    @Field("required_skills")
    private List<String> requiredSkills;
    
    @Field("preferred_skills")
    private List<String> preferredSkills;
    
    @Field("experience_level")
    private ExperienceLevel experienceLevel;
    
    @Field("application_count")
    private Integer applicationCount = 0;

    // Constructors
    public JobListing() {}

    public JobListing(String title, String department, String location, String description, 
                     String requirements, JobType type, String hrManagerId, String tenantId) {
        this.title = title;
        this.department = department;
        this.location = location;
        this.description = description;
        this.requirements = requirements;
        this.type = type;
        this.hrManagerId = hrManagerId;
        this.tenantId = tenantId;
        this.status = JobStatus.DRAFT;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTenantId() { return tenantId; }
    public void setTenantId(String tenantId) { this.tenantId = tenantId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getRequirements() { return requirements; }
    public void setRequirements(String requirements) { this.requirements = requirements; }

    public String getBenefits() { return benefits; }
    public void setBenefits(String benefits) { this.benefits = benefits; }

    public JobType getType() { return type; }
    public void setType(JobType type) { this.type = type; }

    public JobStatus getStatus() { return status; }
    public void setStatus(JobStatus status) { this.status = status; }

    public String getHrManagerId() { return hrManagerId; }
    public void setHrManagerId(String hrManagerId) { this.hrManagerId = hrManagerId; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public LocalDateTime getApplicationDeadline() { return applicationDeadline; }
    public void setApplicationDeadline(LocalDateTime applicationDeadline) { this.applicationDeadline = applicationDeadline; }

    public SalaryRange getSalaryRange() { return salaryRange; }
    public void setSalaryRange(SalaryRange salaryRange) { this.salaryRange = salaryRange; }

    public List<String> getRequiredSkills() { return requiredSkills; }
    public void setRequiredSkills(List<String> requiredSkills) { this.requiredSkills = requiredSkills; }

    public List<String> getPreferredSkills() { return preferredSkills; }
    public void setPreferredSkills(List<String> preferredSkills) { this.preferredSkills = preferredSkills; }

    public ExperienceLevel getExperienceLevel() { return experienceLevel; }
    public void setExperienceLevel(ExperienceLevel experienceLevel) { this.experienceLevel = experienceLevel; }

    public Integer getApplicationCount() { return applicationCount; }
    public void setApplicationCount(Integer applicationCount) { this.applicationCount = applicationCount; }

    // Enums
    public enum JobType {
        FULL_TIME, PART_TIME, CONTRACT, INTERNSHIP, FREELANCE
    }

    public enum JobStatus {
        DRAFT, ACTIVE, PAUSED, CLOSED
    }

    public enum ExperienceLevel {
        ENTRY_LEVEL, MID_LEVEL, SENIOR_LEVEL, EXECUTIVE
    }

    // Nested class for salary range
    public static class SalaryRange {
        private Double minSalary;
        private Double maxSalary;
        private String currency;

        public SalaryRange() {}

        public SalaryRange(Double minSalary, Double maxSalary, String currency) {
            this.minSalary = minSalary;
            this.maxSalary = maxSalary;
            this.currency = currency;
        }

        public Double getMinSalary() { return minSalary; }
        public void setMinSalary(Double minSalary) { this.minSalary = minSalary; }

        public Double getMaxSalary() { return maxSalary; }
        public void setMaxSalary(Double maxSalary) { this.maxSalary = maxSalary; }

        public String getCurrency() { return currency; }
        public void setCurrency(String currency) { this.currency = currency; }
    }
}
