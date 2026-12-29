package com.burhan.bobcsp.controller;

import com.burhan.bobcsp.dto.CreateNoticeDto;
import com.burhan.bobcsp.dto.CspStatsDto;
import com.burhan.bobcsp.dto.ServiceRequestResponseDto;
import com.burhan.bobcsp.dto.UpdateRequestStatusDto;
import com.burhan.bobcsp.entity.Notice;
import com.burhan.bobcsp.service.AdminAuthService;
import com.burhan.bobcsp.service.CspService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminAuthService authService;
    private final CspService cspService;

    public AdminController(AdminAuthService authService, CspService cspService) {
        this.authService = authService;
        this.cspService = cspService;
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> credentials) {
        String token = authService.login(credentials.get("username"), credentials.get("password"));
        return Map.of(
                "token", token,
                "username", credentials.get("username")
        );
    }

    @PostMapping("/logout")
    public Map<String, String> logout(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            authService.logout(authHeader.substring(7).trim());
        }
        return Map.of("message", "Signed out successfully.");
    }

    @GetMapping("/stats")
    public CspStatsDto stats(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        authService.verifyToken(authHeader);
        return cspService.getStats();
    }

    @GetMapping("/requests")
    public List<ServiceRequestResponseDto> listRequests(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestParam(required = false) String status) {
        authService.verifyToken(authHeader);
        return cspService.getAdminRequests(status);
    }

    @PatchMapping("/requests/{id}/status")
    public ServiceRequestResponseDto updateStatus(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @PathVariable Long id,
            @Valid @RequestBody UpdateRequestStatusDto dto) {
        authService.verifyToken(authHeader);
        return cspService.updateRequestStatus(id, dto);
    }

    @GetMapping("/notices")
    public List<Notice> listNotices(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        authService.verifyToken(authHeader);
        return cspService.getAllNotices();
    }

    @PostMapping("/notices")
    public ResponseEntity<Notice> createNotice(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @Valid @RequestBody CreateNoticeDto dto) {
        authService.verifyToken(authHeader);
        return ResponseEntity.status(HttpStatus.CREATED).body(cspService.createNotice(dto));
    }

    @DeleteMapping("/notices/{id}")
    public ResponseEntity<Void> deleteNotice(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @PathVariable Long id) {
        authService.verifyToken(authHeader);
        cspService.deleteNotice(id);
        return ResponseEntity.noContent().build();
    }
}
