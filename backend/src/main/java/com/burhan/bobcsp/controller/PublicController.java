package com.burhan.bobcsp.controller;

import com.burhan.bobcsp.dto.CreateServiceRequestDto;
import com.burhan.bobcsp.dto.CspStatsDto;
import com.burhan.bobcsp.dto.ServiceRequestResponseDto;
import com.burhan.bobcsp.entity.BankingService;
import com.burhan.bobcsp.entity.Notice;
import com.burhan.bobcsp.service.CspService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PublicController {

    private final CspService cspService;

    public PublicController(CspService cspService) {
        this.cspService = cspService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of(
                "status", "UP",
                "service", "Burhan SK - Bank of Baroda CSP API"
        );
    }

    @GetMapping("/services")
    public List<BankingService> listServices(@RequestParam(required = false) String category) {
        return cspService.getServices(category);
    }

    @GetMapping("/services/{id}")
    public BankingService getService(@PathVariable Long id) {
        return cspService.getServiceById(id);
    }

    @GetMapping("/notices")
    public List<Notice> listNotices() {
        return cspService.getActiveNotices();
    }

    @GetMapping("/stats")
    public CspStatsDto getStats() {
        return cspService.getStats();
    }

    @PostMapping("/requests")
    public ResponseEntity<ServiceRequestResponseDto> submitRequest(@Valid @RequestBody CreateServiceRequestDto dto) {
        ServiceRequestResponseDto created = cspService.createServiceRequest(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/requests/track/{referenceCode}")
    public ServiceRequestResponseDto trackRequest(@PathVariable String referenceCode) {
        return cspService.trackByReferenceCode(referenceCode);
    }
}
