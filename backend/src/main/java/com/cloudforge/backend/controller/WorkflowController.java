
package com.cloudforge.backend.controller;

import java.net.URI;
import java.util.List;
import java.util.Map;
import java.util.Set;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.cloudforge.backend.entity.User;
import com.cloudforge.backend.entity.Workflow;
import com.cloudforge.backend.repository.UserRepository;
import com.cloudforge.backend.service.WorkflowService;

@RestController
@RequestMapping("/api/workflows")
public class WorkflowController {

    private final WorkflowService workflowService;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    private static final Set<String> ALLOWED_HTTP_METHODS = Set.of(
            "GET", "POST", "PUT", "PATCH", "DELETE"
    );

    public WorkflowController(
            WorkflowService workflowService,
            UserRepository userRepository) {

        this.workflowService = workflowService;
        this.userRepository = userRepository;
    }

    private User getAuthenticatedUser(Authentication authentication) {
        return userRepository
                .findByEmail(authentication.getName())
                .orElse(null);
    }

    private List<Map<String, Object>> parseSteps(String stepsJson) {
        try {
            if (stepsJson == null || stepsJson.isBlank()) {
                return List.of();
            }

            return objectMapper.readValue(
                    stepsJson,
                    new TypeReference<List<Map<String, Object>>>() {}
            );

        } catch (Exception exception) {
            return List.of();
        }
    }

    private void validateLogStep(Map<?, ?> step) {

        Object message = step.get("message");

        if (message == null || message.toString().isBlank()) {
            throw new IllegalArgumentException(
                    "Every LOG step needs a message."
            );
        }
    }

    private void validateHttpRequestStep(Map<?, ?> step) {

        Object methodObject = step.get("method");
        Object urlObject = step.get("url");

        if (methodObject == null || methodObject.toString().isBlank()) {
            throw new IllegalArgumentException(
                    "HTTP Request method is required."
            );
        }

        String method = methodObject.toString()
                .trim()
                .toUpperCase();

        if (!ALLOWED_HTTP_METHODS.contains(method)) {
            throw new IllegalArgumentException(
                    "Invalid HTTP method. Allowed methods: GET, POST, PUT, PATCH, DELETE."
            );
        }

        if (urlObject == null || urlObject.toString().isBlank()) {
            throw new IllegalArgumentException(
                    "HTTP Request URL is required."
            );
        }

        String url = urlObject.toString().trim();

        try {
            URI uri = URI.create(url);

            String scheme = uri.getScheme();

            if (scheme == null ||
                    (!scheme.equalsIgnoreCase("http") &&
                     !scheme.equalsIgnoreCase("https")) ||
                    uri.getHost() == null) {

                throw new IllegalArgumentException(
                        "Please enter a valid HTTP or HTTPS URL."
                );
            }

        } catch (IllegalArgumentException exception) {
            throw new IllegalArgumentException(
                    "Please enter a valid HTTP or HTTPS URL."
            );
        }

        Object headersObject = step.get("headers");

        if (headersObject != null) {

            if (!(headersObject instanceof Map<?, ?> headers)) {
                throw new IllegalArgumentException(
                        "HTTP headers must be a JSON object."
                );
            }

            for (Map.Entry<?, ?> header : headers.entrySet()) {

                Object key = header.getKey();
                Object value = header.getValue();

                if (key == null || key.toString().isBlank()) {
                    throw new IllegalArgumentException(
                            "HTTP header names cannot be empty."
                    );
                }

                if (value == null) {
                    throw new IllegalArgumentException(
                            "HTTP header values cannot be empty."
                    );
                }

                if (key.toString().contains("\r") ||
                        key.toString().contains("\n") ||
                        value.toString().contains("\r") ||
                        value.toString().contains("\n")) {

                    throw new IllegalArgumentException(
                            "HTTP headers cannot contain newline characters."
                    );
                }
            }
        }

        Object body = step.get("body");

        if (body != null && !(body instanceof String)) {
            throw new IllegalArgumentException(
                    "HTTP Request body must be text."
            );
        }
    }

    private String serializeSteps(Object stepsObject)
            throws JsonProcessingException {

        if (stepsObject == null) {
            return "[]";
        }

        if (!(stepsObject instanceof List<?> steps)) {
            throw new IllegalArgumentException(
                    "Workflow steps must be a list."
            );
        }

        for (Object item : steps) {

            if (!(item instanceof Map<?, ?> step)) {
                throw new IllegalArgumentException(
                        "Each workflow step must be an object."
                );
            }

            Object typeObject = step.get("type");

            if (typeObject == null || typeObject.toString().isBlank()) {
                throw new IllegalArgumentException(
                        "Every workflow step needs an action type."
                );
            }

            String type = typeObject.toString()
                    .trim()
                    .toUpperCase()
                    .replace(" ", "_");

            switch (type) {

                case "LOG":
                    validateLogStep(step);
                    break;

                case "HTTP_REQUEST":
                    validateHttpRequestStep(step);
                    break;

                default:
                    throw new IllegalArgumentException(
                            "Unsupported workflow action: " + typeObject
                    );
            }
        }

        return objectMapper.writeValueAsString(stepsObject);
    }

    private Map<String, Object> workflowResponse(Workflow workflow) {

        return Map.of(
                "id", workflow.getId(),
                "name", workflow.getName(),
                "description", workflow.getDescription() == null
                        ? "" : workflow.getDescription(),
                "status", workflow.getStatus(),
                "workflowSteps", parseSteps(workflow.getWorkflowSteps())
        );
    }

    @GetMapping
    public ResponseEntity<?> getAllWorkflows(
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        List<Map<String, Object>> workflows =
                workflowService.getAllWorkflows(user.getId())
                        .stream()
                        .map(this::workflowResponse)
                        .toList();

        return ResponseEntity.ok(workflows);
    }

    @PostMapping
    public ResponseEntity<?> createWorkflow(
            @RequestBody Map<String, Object> request,
            Authentication authentication) {

        String name = (String) request.get("name");

        String description = (String) request.getOrDefault(
                "description", ""
        );

        if (name == null || name.isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Workflow name is required"));
        }

        User user = getAuthenticatedUser(authentication);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        try {

            String stepsJson = serializeSteps(
                    request.get("workflowSteps")
            );

            Workflow workflow = workflowService.createWorkflow(
                    name.trim(),
                    description,
                    stepsJson,
                    user
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of(
                            "message", "Workflow created successfully!",
                            "workflow", workflowResponse(workflow)
                    )
            );

        } catch (IllegalArgumentException exception) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", exception.getMessage()));

        } catch (JsonProcessingException exception) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid workflow steps."));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateWorkflow(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        String name = (String) request.get("name");
        String description = (String) request.get("description");
        String status = (String) request.get("status");

        if (status != null &&
                !status.equals("ACTIVE") &&
                !status.equals("INACTIVE")) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid workflow status"));
        }

        try {

            String stepsJson = request.containsKey("workflowSteps")
                    ? serializeSteps(request.get("workflowSteps"))
                    : null;

            return workflowService.updateWorkflow(
                    id,
                    user.getId(),
                    name,
                    description,
                    status,
                    stepsJson
            ).<ResponseEntity<?>>map(workflow ->
                    ResponseEntity.ok(
                            Map.of(
                                    "message", "Workflow updated successfully!",
                                    "workflow", workflowResponse(workflow)
                            )
                    )
            ).orElseGet(() ->
                    ResponseEntity.status(404)
                            .body(Map.of("message", "Workflow not found"))
            );

        } catch (IllegalArgumentException exception) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", exception.getMessage()));

        } catch (JsonProcessingException exception) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Invalid workflow steps."));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteWorkflow(
            @PathVariable Long id,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        boolean deleted = workflowService.deleteWorkflow(
                id,
                user.getId()
        );

        if (!deleted) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "Workflow not found"));
        }

        return ResponseEntity.ok(
                Map.of("message", "Workflow deleted successfully!")
        );
    }
}
