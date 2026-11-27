
package com.cloudforge.backend.service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.net.http.HttpTimeoutException;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cloudforge.backend.entity.Workflow;
import com.cloudforge.backend.entity.WorkflowExecution;
import com.cloudforge.backend.repository.WorkflowExecutionRepository;
import com.cloudforge.backend.repository.WorkflowRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class WorkflowExecutionService {

    private final WorkflowRepository workflowRepository;
    private final WorkflowExecutionRepository executionRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .followRedirects(HttpClient.Redirect.NORMAL)
            .build();

    public WorkflowExecutionService(
            WorkflowRepository workflowRepository,
            WorkflowExecutionRepository executionRepository) {

        this.workflowRepository = workflowRepository;
        this.executionRepository = executionRepository;
    }

    @Transactional
    public WorkflowExecution executeWorkflow(Long workflowId, Long userId) {

        Optional<Workflow> optionalWorkflow =
                workflowRepository.findByIdAndUserId(workflowId, userId);

        if (optionalWorkflow.isEmpty()) {
            throw new RuntimeException("Workflow not found.");
        }

        Workflow workflow = optionalWorkflow.get();

        if (!"ACTIVE".equals(workflow.getStatus())) {
            throw new RuntimeException(
                    "Only active workflows can be executed.");
        }

        WorkflowExecution execution = new WorkflowExecution();
        execution.setWorkflow(workflow);
        execution.setStatus("RUNNING");
        execution.setStartedAt(LocalDateTime.now());
        execution.setExecutionLog("Workflow execution started.\n");

        execution = executionRepository.save(execution);

        StringBuilder log = new StringBuilder();

        log.append("Workflow: ")
                .append(workflow.getName())
                .append("\nExecution started.\n\n");

        int stepNumber = 0;

        try {
            String stepsJson = workflow.getWorkflowSteps();

            List<Map<String, Object>> steps =
                    objectMapper.readValue(
                            stepsJson,
                            new TypeReference<List<Map<String, Object>>>() {});

            if (steps == null || steps.isEmpty()) {
                log.append("No workflow steps found.\n");
            }

            for (Map<String, Object> step : steps) {

                stepNumber++;

                String stepType = String.valueOf(
                        step.getOrDefault("type", "LOG"))
                        .toUpperCase();

                log.append("--------------------------------\n");
                log.append("Step ")
                        .append(stepNumber)
                        .append(" - ")
                        .append(stepType)
                        .append("\n");

                if ("LOG".equals(stepType)) {
                    executeLogStep(step, log);

                } else if ("HTTP_REQUEST".equals(stepType)
                        || "HTTP REQUEST".equals(stepType)) {

                    executeHttpRequestStep(step, log);

                } else {
                    throw new IllegalArgumentException(
                            "Unsupported step type: " + stepType);
                }

                log.append("Step ")
                        .append(stepNumber)
                        .append(" completed successfully.\n\n");
            }

            log.append("--------------------------------\n");
            log.append("Workflow execution completed successfully.\n");

            execution.setStatus("SUCCESS");
            execution.setErrorMessage(null);

        } catch (HttpTimeoutException exception) {

            handleExecutionFailure(
                    execution,
                    log,
                    stepNumber,
                    "HTTP request timed out. Please check the server or URL.");

        } catch (Exception exception) {

            String error = exception.getMessage();

            if (error == null || error.isBlank()) {
                error = exception.getClass().getSimpleName()
                        + " occurred during execution.";
            }

            handleExecutionFailure(
                    execution,
                    log,
                    stepNumber,
                    error);
        }

        execution.setExecutionLog(log.toString());
        execution.setCompletedAt(LocalDateTime.now());

        return executionRepository.save(execution);
    }

    private void handleExecutionFailure(
            WorkflowExecution execution,
            StringBuilder log,
            int stepNumber,
            String error) {

        log.append("\n--------------------------------\n");
        log.append("EXECUTION FAILED\n");

        if (stepNumber > 0) {
            log.append("Failed at Step: ")
                    .append(stepNumber)
                    .append("\n");
        }

        log.append("Error: ")
                .append(error)
                .append("\n");

        log.append("Workflow execution stopped.\n");

        execution.setStatus("FAILED");
        execution.setErrorMessage(error);
        execution.setExecutionLog(log.toString());
    }

    private void executeLogStep(
            Map<String, Object> step,
            StringBuilder log) {

        String message = String.valueOf(
                step.getOrDefault("message", "Step executed"));

        log.append("Message: ")
                .append(message)
                .append("\n");

        log.append("Result: SUCCESS\n");
    }

    private void executeHttpRequestStep(
            Map<String, Object> step,
            StringBuilder log) throws Exception {

        String method = String.valueOf(
                step.getOrDefault("method", "GET"))
                .toUpperCase();

        String url = String.valueOf(
                step.getOrDefault("url", "")).trim();

        if (url.isBlank()) {
            throw new IllegalArgumentException(
                    "HTTP Request URL is required.");
        }

        URI uri;

        try {
            uri = URI.create(url);
        } catch (IllegalArgumentException exception) {
            throw new IllegalArgumentException(
                    "Invalid HTTP Request URL: " + url);
        }

        String scheme = uri.getScheme();

        if (scheme == null
                || (!scheme.equalsIgnoreCase("http")
                && !scheme.equalsIgnoreCase("https"))
                || uri.getHost() == null) {

            throw new IllegalArgumentException(
                    "A valid HTTP or HTTPS URL is required.");
        }

        List<String> allowedMethods = List.of(
                "GET", "POST", "PUT", "PATCH", "DELETE");

        if (!allowedMethods.contains(method)) {
            throw new IllegalArgumentException(
                    "Unsupported HTTP method: " + method);
        }

        log.append("Method: ").append(method).append("\n");
        log.append("URL: ").append(url).append("\n");

        HttpRequest.Builder requestBuilder =
                HttpRequest.newBuilder()
                        .uri(uri)
                        .timeout(Duration.ofSeconds(30))
                        .header("Accept", "application/json");

        Object headersObject = step.get("headers");

        if (headersObject instanceof Map<?, ?> headers) {

            for (Map.Entry<?, ?> header : headers.entrySet()) {

                String headerName = String.valueOf(header.getKey());
                String headerValue = String.valueOf(header.getValue());

                if (headerName.isBlank()
                        || headerName.equalsIgnoreCase("host")
                        || headerName.equalsIgnoreCase("content-length")
                        || headerName.equalsIgnoreCase("connection")
                        || headerName.contains("\n")
                        || headerName.contains("\r")
                        || headerValue.contains("\n")
                        || headerValue.contains("\r")) {

                    throw new IllegalArgumentException(
                            "Invalid or restricted HTTP header: "
                                    + headerName);
                }

                requestBuilder.header(headerName, headerValue);
            }
        }

        Object bodyObject = step.get("body");
        String requestBody = "";

        if (bodyObject != null) {
            requestBody = bodyObject instanceof String
                    ? (String) bodyObject
                    : objectMapper.writeValueAsString(bodyObject);
        }

        if (!requestBody.isBlank()
                && !hasHeader(headersObject, "Content-Type")) {

            requestBuilder.header(
                    "Content-Type",
                    "application/json");
        }

        switch (method) {

            case "GET":
                requestBuilder.GET();
                break;

            case "DELETE":
                requestBuilder.DELETE();
                break;

            case "POST":
            case "PUT":
            case "PATCH":
                requestBuilder.method(
                        method,
                        HttpRequest.BodyPublishers.ofString(requestBody));
                break;

            default:
                throw new IllegalArgumentException(
                        "Unsupported HTTP method.");
        }

        log.append("Sending HTTP request...\n");

        HttpRequest request = requestBuilder.build();

        HttpResponse<String> response = httpClient.send(
                request,
                HttpResponse.BodyHandlers.ofString());

        int statusCode = response.statusCode();

        log.append("HTTP Status: ")
                .append(statusCode)
                .append("\n");

        log.append("Response Body:\n")
                .append(truncate(response.body(), 3000))
                .append("\n");

        if (statusCode < 200 || statusCode >= 300) {
            throw new RuntimeException(
                    "HTTP request failed with status code: "
                            + statusCode);
        }

        log.append("HTTP Request Result: SUCCESS\n");
    }

    private boolean hasHeader(
            Object headersObject,
            String headerName) {

        if (!(headersObject instanceof Map<?, ?> headers)) {
            return false;
        }

        return headers.keySet().stream()
                .anyMatch(key ->
                        String.valueOf(key)
                                .equalsIgnoreCase(headerName));
    }

    private String truncate(String value, int maxLength) {

        if (value == null || value.isBlank()) {
            return "(Empty response)";
        }

        if (value.length() <= maxLength) {
            return value;
        }

        return value.substring(0, maxLength)
                + "\n... Response truncated";
    }

    public List<WorkflowExecution> getUserExecutions(Long userId) {
        return executionRepository.findByWorkflowUserId(userId);
    }

    public List<WorkflowExecution> getWorkflowExecutions(
            Long workflowId,
            Long userId) {

        return executionRepository
                .findByWorkflowIdAndWorkflowUserId(workflowId, userId);
    }
}
