package com.burhan.bobcsp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CreateNoticeDto {
    @NotBlank(message = "Title is required")
    @Size(max = 180)
    private String title;

    @NotBlank(message = "Content is required")
    @Size(max = 1500)
    private String content;

    @Size(max = 40)
    private String badge = "INFO";

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getBadge() { return badge; }
    public void setBadge(String badge) { this.badge = badge; }
}
