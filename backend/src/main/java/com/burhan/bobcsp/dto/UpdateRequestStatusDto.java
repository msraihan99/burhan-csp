package com.burhan.bobcsp.dto;

import com.burhan.bobcsp.entity.RequestStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class UpdateRequestStatusDto {

    @NotNull(message = "Status is required")
    private RequestStatus status;

    @Size(max = 1000)
    private String adminRemarks;

    public RequestStatus getStatus() { return status; }
    public void setStatus(RequestStatus status) { this.status = status; }

    public String getAdminRemarks() { return adminRemarks; }
    public void setAdminRemarks(String adminRemarks) { this.adminRemarks = adminRemarks; }
}
