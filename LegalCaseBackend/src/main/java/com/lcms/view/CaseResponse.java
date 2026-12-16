package com.lcms.view;

public class CaseResponse {

    private Long id;
    private String title;
    private String type;
    private String status;
    private Long lawyerId;
    private String lawyerName;
    private Long clientId;
    private String clientName;
    private String filed;
    private String hearing;
    private String description;

    public CaseResponse(Long id, String title, String type, String status,
                        Long lawyerId, String lawyerName,
                        Long clientId, String clientName,
                        String filed, String hearing, String description) {
        this.id = id;
        this.title = title;
        this.type = type;
        this.status = status;
        this.lawyerId = lawyerId;
        this.lawyerName = lawyerName;
        this.clientId = clientId;
        this.clientName = clientName;
        this.filed = filed;
        this.hearing = hearing;
        this.description = description;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getType() { return type; }
    public String getStatus() { return status; }
    public Long getLawyerId() { return lawyerId; }
    public String getLawyerName() { return lawyerName; }
    public Long getClientId() { return clientId; }
    public String getClientName() { return clientName; }
    public String getFiled() { return filed; }
    public String getHearing() { return hearing; }
    public String getDescription() { return description; }
}
