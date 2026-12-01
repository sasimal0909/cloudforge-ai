
package com.cloudforge.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cloudforge.backend.entity.ContactMessage;
import com.cloudforge.backend.service.ContactMessageService;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactMessageService contactMessageService;

    public ContactController(ContactMessageService contactMessageService) {
        this.contactMessageService = contactMessageService;
    }

    @PostMapping
    public ResponseEntity<?> submitContactMessage(
            @RequestBody ContactMessage contactMessage) {

        if (contactMessage.getName() == null
                || contactMessage.getName().isBlank()
                || contactMessage.getEmail() == null
                || contactMessage.getEmail().isBlank()
                || contactMessage.getSubject() == null
                || contactMessage.getSubject().isBlank()
                || contactMessage.getMessage() == null
                || contactMessage.getMessage().isBlank()) {

            return ResponseEntity.badRequest()
                    .body("All fields are required.");
        }

        ContactMessage savedMessage =
                contactMessageService.saveMessage(contactMessage);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedMessage);
    }
}
