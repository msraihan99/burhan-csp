package com.burhan.bobcsp.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "banking_services")
public class BankingService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String code;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 60)
    private String category;

    @Column(name = "short_description", nullable = false, length = 300)
    private String shortDescription;

    @Column(name = "detailed_description", columnDefinition = "TEXT")
    private String detailedDescription;

    @Column(name = "processing_time", length = 80)
    private String processingTime;

    @Column(name = "fee_info", length = 100)
    private String feeInfo;

    @Column(name = "required_documents", columnDefinition = "TEXT")
    private String requiredDocuments;

    @Column(name = "icon_name", length = 60)
    private String iconName;

    @Column(nullable = false)
    private boolean featured = false;

    @Column(nullable = false)
    private boolean active = true;

    @Column(name = "display_order", nullable = false)
    private int displayOrder = 0;

    public BankingService() {
    }

    public BankingService(String code, String title, String category, String shortDescription,
                          String detailedDescription, String processingTime, String feeInfo,
                          String requiredDocuments, String iconName, boolean featured, int displayOrder) {
        this.code = code;
        this.title = title;
        this.category = category;
        this.shortDescription = shortDescription;
        this.detailedDescription = detailedDescription;
        this.processingTime = processingTime;
        this.feeInfo = feeInfo;
        this.requiredDocuments = requiredDocuments;
        this.iconName = iconName;
        this.featured = featured;
        this.active = true;
        this.displayOrder = displayOrder;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getShortDescription() { return shortDescription; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }

    public String getDetailedDescription() { return detailedDescription; }
    public void setDetailedDescription(String detailedDescription) { this.detailedDescription = detailedDescription; }

    public String getProcessingTime() { return processingTime; }
    public void setProcessingTime(String processingTime) { this.processingTime = processingTime; }

    public String getFeeInfo() { return feeInfo; }
    public void setFeeInfo(String feeInfo) { this.feeInfo = feeInfo; }

    public String getRequiredDocuments() { return requiredDocuments; }
    public void setRequiredDocuments(String requiredDocuments) { this.requiredDocuments = requiredDocuments; }

    public String getIconName() { return iconName; }
    public void setIconName(String iconName) { this.iconName = iconName; }

    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
