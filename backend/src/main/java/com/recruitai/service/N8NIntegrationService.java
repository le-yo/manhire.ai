package com.recruitai.service;

import com.recruitai.model.Application;
import com.recruitai.model.JobListing;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class N8NIntegrationService {

    @Value("${n8n.webhook.url}")
    private String n8nWebhookUrl;

    @Value("${n8n.webhook.secret}")
    private String n8nWebhookSecret;

    private final RestTemplate restTemplate = new RestTemplate();

    public void triggerCandidateAnalysis(Application application) {
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("applicationId", application.getId());
            payload.put("tenantId", application.getTenantId());
            payload.put("jobListingId", application.getJobListingId());
            payload.put("candidateName", application.getCandidateName());
            payload.put("candidateEmail", application.getCandidateEmail());
            payload.put("cvFilePath", application.getCvFilePath());
            payload.put("coverLetterFilePath", application.getCoverLetterFilePath());
            payload.put("webhookSecret", n8nWebhookSecret);
            payload.put("action", "ANALYZE_CANDIDATE");

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("X-Webhook-Secret", n8nWebhookSecret);

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);

            restTemplate.postForObject(n8nWebhookUrl + "/candidate-analysis", request, String.class);
        } catch (Exception e) {
            // Log error but don't fail the application creation
            System.err.println("Failed to trigger N8N workflow: " + e.getMessage());
        }
    }

    public void triggerEmailProcessing(String tenantId) {
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("tenantId", tenantId);
            payload.put("webhookSecret", n8nWebhookSecret);
            payload.put("action", "PROCESS_EMAILS");

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("X-Webhook-Secret", n8nWebhookSecret);

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);

            restTemplate.postForObject(n8nWebhookUrl + "/email-processing", request, String.class);
        } catch (Exception e) {
            System.err.println("Failed to trigger email processing workflow: " + e.getMessage());
        }
    }

    public void sendAnalysisResults(String applicationId, Double aiScore, Application.AIAnalysis analysis) {
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("applicationId", applicationId);
            payload.put("aiScore", aiScore);
            payload.put("analysis", analysis);
            payload.put("webhookSecret", n8nWebhookSecret);
            payload.put("action", "UPDATE_ANALYSIS");

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("X-Webhook-Secret", n8nWebhookSecret);

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(payload, headers);

            restTemplate.postForObject(n8nWebhookUrl + "/analysis-results", request, String.class);
        } catch (Exception e) {
            System.err.println("Failed to send analysis results: " + e.getMessage());
        }
    }
}
