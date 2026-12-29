package com.burhan.bobcsp.service;

import com.burhan.bobcsp.dto.*;
import com.burhan.bobcsp.entity.BankingService;
import com.burhan.bobcsp.entity.Notice;
import com.burhan.bobcsp.entity.RequestStatus;
import com.burhan.bobcsp.entity.ServiceRequest;
import com.burhan.bobcsp.exception.ResourceNotFoundException;
import com.burhan.bobcsp.repository.BankingServiceRepository;
import com.burhan.bobcsp.repository.NoticeRepository;
import com.burhan.bobcsp.repository.ServiceRequestRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Year;
import java.util.List;

@Service
public class CspService {

    private final BankingServiceRepository serviceRepository;
    private final ServiceRequestRepository requestRepository;
    private final NoticeRepository noticeRepository;
    private final SecureRandom random = new SecureRandom();

    public CspService(BankingServiceRepository serviceRepository,
                      ServiceRequestRepository requestRepository,
                      NoticeRepository noticeRepository) {
        this.serviceRepository = serviceRepository;
        this.requestRepository = requestRepository;
        this.noticeRepository = noticeRepository;
    }

    public List<BankingService> getServices(String category) {
        if (category == null || category.isBlank() || category.equalsIgnoreCase("ALL")) {
            return serviceRepository.findByActiveTrueOrderByDisplayOrderAscIdAsc();
        }
        return serviceRepository.findByActiveTrueAndCategoryIgnoreCaseOrderByDisplayOrderAscIdAsc(category.trim());
    }

    public BankingService getServiceById(Long id) {
        return serviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Service not found with id: " + id));
    }

    public List<Notice> getActiveNotices() {
        return noticeRepository.findByActiveTrueOrderByCreatedAtDesc();
    }

    public List<Notice> getAllNotices() {
        return noticeRepository.findAllByOrderByCreatedAtDesc();
    }

    public CspStatsDto getStats() {
        return new CspStatsDto(
                serviceRepository.count(),
                requestRepository.count(),
                requestRepository.countByStatus(RequestStatus.COMPLETED),
                requestRepository.countByStatus(RequestStatus.PENDING),
                noticeRepository.findByActiveTrueOrderByCreatedAtDesc().size()
        );
    }

    @Transactional
    public ServiceRequestResponseDto createServiceRequest(CreateServiceRequestDto dto) {
        ServiceRequest entity = new ServiceRequest();
        entity.setReferenceCode(generateUniqueReferenceCode());
        entity.setCustomerName(dto.getCustomerName().trim());
        entity.setPhoneNumber(dto.getPhoneNumber().trim());
        entity.setEmail(dto.getEmail() != null && !dto.getEmail().isBlank() ? dto.getEmail().trim() : null);
        entity.setVillageOrArea(dto.getVillageOrArea() != null ? dto.getVillageOrArea().trim() : null);
        entity.setPreferredDate(dto.getPreferredDate());
        entity.setPreferredSlot(dto.getPreferredSlot());
        entity.setMessage(dto.getMessage() != null ? dto.getMessage().trim() : null);
        entity.setStatus(RequestStatus.PENDING);

        if (dto.getServiceId() != null) {
            BankingService service = serviceRepository.findById(dto.getServiceId()).orElse(null);
            if (service != null) {
                entity.setService(service);
                entity.setServiceTitle(service.getTitle());
            } else {
                entity.setServiceTitle(resolveFallbackTitle(dto.getServiceTitle()));
            }
        } else {
            entity.setServiceTitle(resolveFallbackTitle(dto.getServiceTitle()));
        }

        ServiceRequest saved = requestRepository.save(entity);
        return ServiceRequestResponseDto.from(saved);
    }

    public ServiceRequestResponseDto trackByReferenceCode(String referenceCode) {
        if (referenceCode == null || referenceCode.isBlank()) {
            throw new IllegalArgumentException("Please provide a valid tracking reference code.");
        }
        ServiceRequest sr = requestRepository.findByReferenceCodeIgnoreCase(referenceCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No request found with reference code: " + referenceCode.trim().toUpperCase()));
        return ServiceRequestResponseDto.fromPublicTracking(sr);
    }

    public List<ServiceRequestResponseDto> getAdminRequests(String statusParam) {
        List<ServiceRequest> list;
        if (statusParam == null || statusParam.isBlank() || statusParam.equalsIgnoreCase("ALL")) {
            list = requestRepository.findAllByOrderByCreatedAtDesc();
        } else {
            RequestStatus status = RequestStatus.valueOf(statusParam.trim().toUpperCase());
            list = requestRepository.findByStatusOrderByCreatedAtDesc(status);
        }
        return list.stream().map(ServiceRequestResponseDto::from).toList();
    }

    @Transactional
    public ServiceRequestResponseDto updateRequestStatus(Long id, UpdateRequestStatusDto dto) {
        ServiceRequest sr = requestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Request not found with id: " + id));
        sr.setStatus(dto.getStatus());
        if (dto.getAdminRemarks() != null) {
            sr.setAdminRemarks(dto.getAdminRemarks().trim());
        }
        return ServiceRequestResponseDto.from(requestRepository.save(sr));
    }

    @Transactional
    public Notice createNotice(CreateNoticeDto dto) {
        Notice notice = new Notice(
                dto.getTitle().trim(),
                dto.getContent().trim(),
                dto.getBadge() != null && !dto.getBadge().isBlank() ? dto.getBadge().trim().toUpperCase() : "INFO"
        );
        return noticeRepository.save(notice);
    }

    @Transactional
    public void deleteNotice(Long id) {
        if (!noticeRepository.existsById(id)) {
            throw new ResourceNotFoundException("Notice not found with id: " + id);
        }
        noticeRepository.deleteById(id);
    }

    private String resolveFallbackTitle(String title) {
        if (title != null && !title.isBlank()) {
            return title.trim();
        }
        return "General CSP Enquiry";
    }

    private String generateUniqueReferenceCode() {
        int year = Year.now().getValue();
        for (int attempt = 0; attempt < 10; attempt++) {
            int num = 1000 + random.nextInt(9000);
            String candidate = "BOB-CSP-" + year + "-" + num;
            if (requestRepository.findByReferenceCodeIgnoreCase(candidate).isEmpty()) {
                return candidate;
            }
        }
        return "BOB-CSP-" + year + "-" + System.currentTimeMillis() % 100000;
    }
}
