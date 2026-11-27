
package com.cloudforge.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.cloudforge.backend.entity.WorkflowExecution;

@Repository
public interface WorkflowExecutionRepository
        extends JpaRepository<WorkflowExecution, Long> {

    @Query("""
        SELECT e
        FROM WorkflowExecution e
        JOIN FETCH e.workflow w
        WHERE w.user.id = :userId
        ORDER BY e.createdAt DESC
    """)
    List<WorkflowExecution> findByWorkflowUserId(
            @Param("userId") Long userId
    );

    @Query("""
        SELECT e
        FROM WorkflowExecution e
        JOIN FETCH e.workflow w
        WHERE w.id = :workflowId
        AND w.user.id = :userId
        ORDER BY e.createdAt DESC
    """)
    List<WorkflowExecution> findByWorkflowIdAndWorkflowUserId(
            @Param("workflowId") Long workflowId,
            @Param("userId") Long userId
    );
}
