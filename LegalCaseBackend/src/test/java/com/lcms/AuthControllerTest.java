package com.lcms;

import com.lcms.controller.AuthController;
import com.lcms.service.ApiException;
import com.lcms.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AuthController.class)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    @Test
    void register_shortPassword_returns400() throws Exception {
        String body = """
                {
                  "name": "Test User",
                  "email": "test@example.com",
                  "phone": "0788123456",
                  "password": "123",
                  "role": "client"
                }
                """;

        mockMvc.perform(post("/api/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Password must be at least 6 characters."));
    }

    @Test
    void register_invalidEmail_returns400() throws Exception {
        String body = """
                {
                  "name": "Test User",
                  "email": "abc",
                  "phone": "0788123456",
                  "password": "password123",
                  "role": "client"
                }
                """;

        mockMvc.perform(post("/api/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Please enter a valid email address."));
    }

    @Test
    void login_wrongCredentials_returns401() throws Exception {
        when(userService.login(any()))
                .thenThrow(new ApiException(HttpStatus.UNAUTHORIZED,
                        "Wrong email, password or account type."));

        String body = """
                {
                  "email": "wrong@example.com",
                  "password": "wrongpass",
                  "role": "client"
                }
                """;

        mockMvc.perform(post("/api/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.error").value("Wrong email, password or account type."));
    }
}
