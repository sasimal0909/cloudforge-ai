
package com.cloudforge.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cloudforge.backend.entity.Workflow;

public interface WorkflowRepository extends JpaRepository<Workflow, Long> {

    // Get all workflows belonging to a specific user
    List<Workflow> findByUserId(Long userId);

    // Find a workflow using workflow ID and user ID
    Optional<Workflow> findByIdAndUserId(Long id, Long userId);

    // Delete a workflow belonging to a specific user
    void deleteByIdAndUserId(Long id, Long userId);

}
