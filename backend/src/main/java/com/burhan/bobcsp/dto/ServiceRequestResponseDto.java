package com.burhan.bobcsp.dto;

import com.burhan.bobcsp.entity.RequestStatus;
import com.burhan.bobcsp.entity.ServiceRequest;
import java.time.LocalDateTime;

public class ServiceRequestResponseDto {
    private Long id;
    private String referenceCode;
    private String customerName;
    private String phoneNumber;
    private String email;
    private String villageOrArea;
    private Long serviceId;
    private String serviceTitle;
    private String preferredDate;
    private String preferredSlot;
    private String message;
    private RequestStatus status;
    private String adminRemarks;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static ServiceRequestResponseDto from(ServiceRequest sr) {
        ServiceRequestResponseDto dto = new ServiceRequestResponseDto();
        dto.setId(sr.getId());
        dto.setReferenceCode(sr.getReferenceCode());
        dto.setCustomerName(sr.getCustomerName());
        dto.setPhoneNumber(sr.getPhoneNumber());
        dto.setEmail(sr.getEmail());
        dto.setVillageOrArea(sr.getVillageOrArea());
        dto.setServiceId(sr.getService() != null ? sr.getService().getId() : null);
        dto.setServiceTitle(sr.getServiceTitle());
        dto.setPreferredDate(sr.getPreferredDate());
        dto.setPreferredSlot(sr.getPreferredSlot());
        dto.setMessage(sr.getMessage());
        dto.setStatus(sr.getStatus());
        dto.setAdminRemarks(sr.getAdminRemarks());
        dto.setCreatedAt(sr.getCreatedAt());
        dto.setUpdatedAt(sr.getUpdatedAt());
        return dto;
    }

    public static ServiceRequestResponseDto fromPublicTracking(ServiceRequest sr) {
        ServiceRequestResponseDto dto = from(sr);
        String phone = sr.getPhoneNumber();
        if (phone != null && phone.length() >= 4) {
            dto.setPhoneNumber("******" + phone.substring(phone.length() - 4));
        }
        dto.setEmail(null);
        return dto;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getReferenceCode() { return referenceCode; }
    public void setReferenceCode(String referenceCode) { this.referenceCode = referenceCode; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getVillageOrArea() { return villageOrArea; }
    public void setVillageOrArea(String villageOrArea) { this.villageOrArea = villageOrArea; }
    public Long getServiceId() { return serviceId; }
    public void setServiceId(Long serviceId) { this.serviceId = serviceId; }
    public String getServiceTitle() { return serviceTitle; }
    public void setServiceTitle(String serviceTitle) { this.serviceTitle = serviceTitle; }
    public String getPreferredDate() { return preferredDate; }
    public void setPreferredDate(String preferredDate) { this.preferredDate = preferredDate; }
    public String getPreferredSlot() { return preferredSlot; }
    public void setPreferredSlot(String preferredSlot) { this.preferredSlot = preferredSlot; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public RequestStatus getStatus() { return status; }
    public void setStatus(RequestStatus status) { this.status = status; }
    public String getAdminRemarks() { return adminRemarks; }
    public void setAdminRemarks(String adminRemarks) { this.adminRemarks = adminRemarks; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
