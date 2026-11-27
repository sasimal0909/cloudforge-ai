
package com.cloudforge.backend.controller;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cloudforge.backend.entity.User;
import com.cloudforge.backend.entity.WorkflowExecution;
import com.cloudforge.backend.repository.UserRepository;
import com.cloudforge.backend.service.WorkflowExecutionService;

@RestController
@RequestMapping("/api")
public class WorkflowExecutionController {

    private final WorkflowExecutionService executionService;
    private final UserRepository userRepository;

    public WorkflowExecutionController(
            WorkflowExecutionService executionService,
            UserRepository userRepository) {

        this.executionService = executionService;
        this.userRepository = userRepository;
    }

    // Execute a workflow
    @PostMapping("/workflows/{workflowId}/execute")
    public ResponseEntity<?> executeWorkflow(
            @PathVariable Long workflowId,
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        try {
            WorkflowExecution execution =
                    executionService.executeWorkflow(
                            workflowId,
                            user.getId()
                    );

            return ResponseEntity.ok(
                    convertExecution(execution)
            );

        } catch (RuntimeException exception) {

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message",
                            exception.getMessage() == null
                                    ? "Workflow execution failed"
                                    : exception.getMessage()
                    )
            );
        }
    }

    // Get all execution history of logged-in user
    @GetMapping("/executions")
    public ResponseEntity<?> getUserExecutions(
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        List<Map<String, Object>> executions =
                executionService.getUserExecutions(user.getId())
                        .stream()
                        .map(this::convertExecution)
                        .toList();

        return ResponseEntity.ok(executions);
    }

    // Get execution history of a specific workflow
    @GetMapping("/workflows/{workflowId}/executions")
    public ResponseEntity<?> getWorkflowExecutions(
            @PathVariable Long workflowId,
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", "User not found"));
        }

        List<Map<String, Object>> executions =
                executionService.getWorkflowExecutions(
                        workflowId,
                        user.getId()
                )
                .stream()
                .map(this::convertExecution)
                .toList();

        return ResponseEntity.ok(executions);
    }

    // Convert execution entity into API response
    private Map<String, Object> convertExecution(
            WorkflowExecution execution) {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("id", execution.getId());
        response.put("workflowId", execution.getWorkflow().getId());
        response.put("workflowName", execution.getWorkflow().getName());
        response.put("status", execution.getStatus());
        response.put("executionLog", execution.getExecutionLog());
        response.put("errorMessage", execution.getErrorMessage());
        response.put("startedAt", execution.getStartedAt());
        response.put("completedAt", execution.getCompletedAt());
        response.put("createdAt", execution.getCreatedAt());

        return response;
    }
}
