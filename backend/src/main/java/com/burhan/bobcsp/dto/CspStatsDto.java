package com.burhan.bobcsp.dto;

public class CspStatsDto {
    private long totalServices;
    private long totalRequests;
    private long completedRequests;
    private long pendingRequests;
    private long activeNotices;

    public CspStatsDto(long totalServices, long totalRequests, long completedRequests,
                       long pendingRequests, long activeNotices) {
        this.totalServices = totalServices;
        this.totalRequests = totalRequests;
        this.completedRequests = completedRequests;
        this.pendingRequests = pendingRequests;
        this.activeNotices = activeNotices;
    }

    public long getTotalServices() { return totalServices; }
    public long getTotalRequests() { return totalRequests; }
    public long getCompletedRequests() { return completedRequests; }
    public long getPendingRequests() { return pendingRequests; }
    public long getActiveNotices() { return activeNotices; }
}
