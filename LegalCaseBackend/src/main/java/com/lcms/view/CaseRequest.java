package com.lcms.view;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class CaseRequest {

    @NotBlank(message = "Case title is required.")
    private String title;

    @NotBlank(message = "Case type must be Civil, Criminal, Labour or Corporate.")
    @Pattern(regexp = "^(Civil|Criminal|Labour|Corporate)$",
             message = "Case type must be Civil, Criminal, Labour or Corporate.")
    private String type;

    private String status;

    @NotNull(message = "Lawyer is required.")
    private Long lawyerId;

    @NotNull(message = "Please choose a client.")
    private Long clientId;

    @NotBlank(message = "Filed date is required.")
    private String filed;

    private String hearing;

    private String description;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Long getLawyerId() { return lawyerId; }
    public void setLawyerId(Long lawyerId) { this.lawyerId = lawyerId; }

    public Long getClientId() { return clientId; }
    public void setClientId(Long clientId) { this.clientId = clientId; }

    public String getFiled() { return filed; }
    public void setFiled(String filed) { this.filed = filed; }

    public String getHearing() { return hearing; }
    public void setHearing(String hearing) { this.hearing = hearing; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
