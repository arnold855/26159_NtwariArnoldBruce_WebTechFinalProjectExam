package com.lcms.view;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class RegisterRequest {

    @NotBlank(message = "Full name is required.")
    @Size(max = 100)
    private String name;

    @NotBlank(message = "Please enter a valid email address.")
    @Pattern(regexp = "^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$",
             message = "Please enter a valid email address.")
    private String email;

    @NotBlank(message = "Phone must contain 9 to 15 digits.")
    @Pattern(regexp = "^\\+?[0-9]{9,15}$",
             message = "Phone must contain 9 to 15 digits.")
    private String phone;

    @NotBlank(message = "Password must be at least 6 characters.")
    @Size(min = 6, message = "Password must be at least 6 characters.")
    private String password;

    @NotBlank(message = "Account type must be client or lawyer.")
    @Pattern(regexp = "^(lawyer|client)$",
             message = "Account type must be client or lawyer.")
    private String role;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}
