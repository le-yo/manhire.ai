package com.recruitai.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
@CrossOrigin(originPatterns = "*")
public class TestController {

    @GetMapping("/ping")
    public ResponseEntity<Map<String, String>> ping() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "OK");
        response.put("message", "Backend is running");
        response.put("timestamp", String.valueOf(System.currentTimeMillis()));
        return ResponseEntity.ok(response);
    }

    @PutMapping("/put-test")
    public ResponseEntity<Map<String, String>> putTest(@RequestBody Map<String, Object> body) {
        Map<String, String> response = new HashMap<>();
        response.put("status", "OK");
        response.put("message", "PUT request received successfully");
        response.put("received", body.toString());
        return ResponseEntity.ok(response);
    }

    @RequestMapping(value = "/cors-test", method = RequestMethod.OPTIONS)
    public ResponseEntity<?> corsTest() {
        return ResponseEntity.ok().build();
    }
}
