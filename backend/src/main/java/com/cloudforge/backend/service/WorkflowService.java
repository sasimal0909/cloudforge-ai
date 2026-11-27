
package com.cloudforge.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cloudforge.backend.entity.User;
import com.cloudforge.backend.entity.Workflow;
import com.cloudforge.backend.repository.WorkflowRepository;

@Service
public class WorkflowService {

    private final WorkflowRepository workflowRepository;

    public WorkflowService(WorkflowRepository workflowRepository) {
        this.workflowRepository = workflowRepository;
    }

    public List<Workflow> getAllWorkflows(Long userId) {
        return workflowRepository.findByUserId(userId);
    }

    public Workflow createWorkflow(
            String name,
            String description,
            String workflowSteps,
            User user) {

        Workflow workflow = new Workflow();

        workflow.setName(name);
        workflow.setDescription(description);
        workflow.setStatus("ACTIVE");
        workflow.setWorkflowSteps(
                workflowSteps == null ? "[]" : workflowSteps
        );
        workflow.setUser(user);

        return workflowRepository.save(workflow);
    }

    public Optional<Workflow> updateWorkflow(
            Long workflowId,
            Long userId,
            String name,
            String description,
            String status,
            String workflowSteps) {

        Optional<Workflow> optionalWorkflow =
                workflowRepository.findByIdAndUserId(workflowId, userId);

        if (optionalWorkflow.isEmpty()) {
            return Optional.empty();
        }

        Workflow workflow = optionalWorkflow.get();

        if (name != null && !name.isBlank()) {
            workflow.setName(name.trim());
        }

        if (description != null) {
            workflow.setDescription(description);
        }

        if (status != null &&
                (status.equals("ACTIVE") || status.equals("INACTIVE"))) {
            workflow.setStatus(status);
        }

        if (workflowSteps != null) {
            workflow.setWorkflowSteps(workflowSteps);
        }

        return Optional.of(workflowRepository.save(workflow));
    }

    @Transactional
    public boolean deleteWorkflow(Long workflowId, Long userId) {

        Optional<Workflow> workflow =
                workflowRepository.findByIdAndUserId(workflowId, userId);

        if (workflow.isEmpty()) {
            return false;
        }

        workflowRepository.deleteByIdAndUserId(workflowId, userId);

        return true;
    }
}
