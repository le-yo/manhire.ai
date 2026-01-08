package com.recruitai.service;

import com.recruitai.config.TenantContext;
import com.recruitai.model.JobDocument;
import com.recruitai.repository.JobDocumentRepository;
import org.apache.tika.exception.TikaException;
import org.apache.tika.metadata.Metadata;
import org.apache.tika.parser.AutoDetectParser;
import org.apache.tika.parser.ParseContext;
import org.apache.tika.sax.BodyContentHandler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.xml.sax.SAXException;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

@Service
public class DocumentProcessingService {

    @Autowired
    private JobDocumentRepository jobDocumentRepository;

    @Autowired
    private TenantContext tenantContext;

    /**
     * Process uploaded document and extract text content
     */
    public Map<String, Object> processDocument(MultipartFile file, String userId) throws IOException {
        String tenantId = tenantContext.getTenantId();
        
        // Validate file type
        String contentType = file.getContentType();
        if (!isValidDocumentType(contentType)) {
            throw new IllegalArgumentException("Invalid file type. Only PDF and Word documents are allowed.");
        }
        
        // Extract text content using Apache Tika
        String extractedContent = extractTextFromDocument(file.getInputStream());
        
        // Use AI to parse the content into structured fields
        Map<String, String> parsedContent = parseJobDescriptionContent(extractedContent);
        
        // Save document to database
        JobDocument jobDocument = new JobDocument(
            null, // jobListingId will be set when job is created
            tenantId,
            file.getOriginalFilename(),
            contentType,
            file.getSize(),
            extractedContent,
            userId
        );
        
        jobDocument = jobDocumentRepository.save(jobDocument);
        
        // Return processed data
        Map<String, Object> result = new HashMap<>();
        result.put("documentId", jobDocument.getId());
        result.put("fileName", jobDocument.getFileName());
        result.put("fileSize", jobDocument.getFileSize());
        result.put("extractedContent", extractedContent);
        result.put("parsedContent", parsedContent);
        
        return result;
    }

    /**
     * Extract text from document using Apache Tika
     */
    private String extractTextFromDocument(InputStream inputStream) throws IOException {
        try {
            BodyContentHandler handler = new BodyContentHandler(-1); // No character limit
            Metadata metadata = new Metadata();
            ParseContext parseContext = new ParseContext();
            AutoDetectParser parser = new AutoDetectParser();
            
            parser.parse(inputStream, handler, metadata, parseContext);
            
            return handler.toString().trim();
        } catch (SAXException | TikaException e) {
            throw new IOException("Failed to extract text from document: " + e.getMessage(), e);
        }
    }

    /**
     * Parse job description content into structured fields
     * This uses simple heuristics - in production, you'd use AI/NLP
     */
    private Map<String, String> parseJobDescriptionContent(String content) {
        Map<String, String> parsed = new HashMap<>();
        
        // Split content into sections
        String[] lines = content.split("\\n");
        StringBuilder description = new StringBuilder();
        StringBuilder requirements = new StringBuilder();
        StringBuilder benefits = new StringBuilder();
        
        String currentSection = "description";
        
        for (String line : lines) {
            String lowerLine = line.toLowerCase().trim();
            
            // Detect section headers
            if (lowerLine.contains("requirement") || lowerLine.contains("qualification") || 
                lowerLine.contains("skills") || lowerLine.contains("experience")) {
                currentSection = "requirements";
                continue;
            } else if (lowerLine.contains("benefit") || lowerLine.contains("perk") || 
                       lowerLine.contains("offer") || lowerLine.contains("compensation")) {
                currentSection = "benefits";
                continue;
            } else if (lowerLine.contains("description") || lowerLine.contains("about the role") ||
                       lowerLine.contains("responsibilities")) {
                currentSection = "description";
                continue;
            }
            
            // Add content to appropriate section
            if (!line.trim().isEmpty()) {
                switch (currentSection) {
                    case "description":
                        description.append(line).append("\n");
                        break;
                    case "requirements":
                        requirements.append(line).append("\n");
                        break;
                    case "benefits":
                        benefits.append(line).append("\n");
                        break;
                }
            }
        }
        
        parsed.put("description", description.toString().trim());
        parsed.put("requirements", requirements.toString().trim());
        parsed.put("benefits", benefits.toString().trim());
        
        // If no specific sections found, put everything in description
        if (parsed.get("description").isEmpty() && parsed.get("requirements").isEmpty()) {
            parsed.put("description", content.trim());
        }
        
        return parsed;
    }

    /**
     * Validate if file type is allowed
     */
    private boolean isValidDocumentType(String contentType) {
        return contentType != null && (
            contentType.equals("application/pdf") ||
            contentType.equals("application/msword") ||
            contentType.equals("application/vnd.openxmlformats-officedocument.wordprocessingml.document")
        );
    }

    /**
     * Link document to job listing
     */
    public void linkDocumentToJob(String documentId, String jobListingId) {
        String tenantId = tenantContext.getTenantId();
        JobDocument document = jobDocumentRepository.findByIdAndTenantId(documentId, tenantId)
            .orElseThrow(() -> new RuntimeException("Document not found"));
        
        document.setJobListingId(jobListingId);
        jobDocumentRepository.save(document);
    }

    /**
     * Get document by ID
     */
    public JobDocument getDocument(String documentId) {
        String tenantId = tenantContext.getTenantId();
        return jobDocumentRepository.findByIdAndTenantId(documentId, tenantId)
            .orElseThrow(() -> new RuntimeException("Document not found"));
    }
}
