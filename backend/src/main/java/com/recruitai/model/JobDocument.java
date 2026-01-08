package com.recruitai.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.time.LocalDateTime;

@Document(collection = "job_documents")
public class JobDocument {
    
    @Id
    private String id;
    
    @Field("job_listing_id")
    private String jobListingId;
    
    @Field("tenant_id")
    private String tenantId;
    
    @Field("file_name")
    private String fileName;
    
    @Field("file_type")
    private String fileType;
    
    @Field("file_size")
    private Long fileSize;
    
    @Field("extracted_content")
    private String extractedContent;
    
    @Field("uploaded_at")
    private LocalDateTime uploadedAt;
    
    @Field("uploaded_by")
    private String uploadedBy;
    
    // Constructors
    public JobDocument() {}
    
    public JobDocument(String jobListingId, String tenantId, String fileName, 
                      String fileType, Long fileSize, String extractedContent, String uploadedBy) {
        this.jobListingId = jobListingId;
        this.tenantId = tenantId;
        this.fileName = fileName;
        this.fileType = fileType;
        this.fileSize = fileSize;
        this.extractedContent = extractedContent;
        this.uploadedBy = uploadedBy;
        this.uploadedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getJobListingId() { return jobListingId; }
    public void setJobListingId(String jobListingId) { this.jobListingId = jobListingId; }
    
    public String getTenantId() { return tenantId; }
    public void setTenantId(String tenantId) { this.tenantId = tenantId; }
    
    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }
    
    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }
    
    public Long getFileSize() { return fileSize; }
    public void setFileSize(Long fileSize) { this.fileSize = fileSize; }
    
    public String getExtractedContent() { return extractedContent; }
    public void setExtractedContent(String extractedContent) { this.extractedContent = extractedContent; }
    
    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }
    
    public String getUploadedBy() { return uploadedBy; }
    public void setUploadedBy(String uploadedBy) { this.uploadedBy = uploadedBy; }
}
