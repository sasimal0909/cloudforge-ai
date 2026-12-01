
package com.cloudforge.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.cloudforge.backend.entity.ContactMessage;

@Repository
public interface ContactMessageRepository
        extends JpaRepository<ContactMessage, Long> {
}
