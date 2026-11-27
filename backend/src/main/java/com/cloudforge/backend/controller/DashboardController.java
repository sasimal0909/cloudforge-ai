
package com.cloudforge.backend.controller;

import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @GetMapping
    public Map<String, Object> getDashboard(
            Authentication authentication) {

        return Map.of(
            "message", "Dashboard data loaded successfully!",
            "email", authentication.getName(),
            "authenticated", true
        );
    }
}
