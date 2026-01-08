package com.recruitai.controller;

import com.recruitai.service.AuthService;
import com.recruitai.service.DocumentProcessingService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(originPatterns = "*")
public class DocumentController {

    @Autowired
    private DocumentProcessingService documentProcessingService;

    @Autowired
    private AuthService authService;

    /**
     * Upload and process job description document
     */
    @PostMapping("/upload")
    public ResponseEntity<?> uploadDocument(
            @RequestParam("file") MultipartFile file,
            HttpServletRequest request
    ) {
        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "File is empty"));
            }

            // Get user ID from token
            String authHeader = request.getHeader("Authorization");
            String userId = null;
            
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7);
                userId = authService.extractUserId(token);
            }

            // Process document
            Map<String, Object> result = documentProcessingService.processDocument(file, userId);
            
            return ResponseEntity.ok(result);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to process document: " + e.getMessage()));
        }
    }

    /**
     * Link document to job listing
     */
    @PostMapping("/{documentId}/link/{jobListingId}")
    public ResponseEntity<?> linkDocumentToJob(
            @PathVariable String documentId,
            @PathVariable String jobListingId
    ) {
        try {
            documentProcessingService.linkDocumentToJob(documentId, jobListingId);
            return ResponseEntity.ok(Map.of("message", "Document linked successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }
}
