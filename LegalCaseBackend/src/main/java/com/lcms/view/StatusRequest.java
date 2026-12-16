package com.lcms.view;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class StatusRequest {

    @NotBlank(message = "Status is required.")
    @Pattern(regexp = "^(Open|In Progress|Closed)$",
             message = "Status must be Open, In Progress or Closed.")
    private String status;

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
