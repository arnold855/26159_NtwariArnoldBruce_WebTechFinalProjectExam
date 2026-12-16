package com.lcms;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.lcms.controller.CaseController;
import com.lcms.service.ApiException;
import com.lcms.service.CaseService;
import com.lcms.view.CaseResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CaseController.class)
class CaseControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private CaseService caseService;

    @Test
    void getCases_returns200AndArray() throws Exception {
        CaseResponse sample = new CaseResponse(
                1L, "Land Dispute", "Civil", "Open",
                1L, "Arnold", 2L, "Eric",
                "2026-01-01", "", "Test case"
        );
        when(caseService.getCases(null, null)).thenReturn(List.of(sample));

        mockMvc.perform(get("/api/cases"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Land Dispute"));
    }

    @Test
    void createCase_validBody_returns201() throws Exception {
        CaseResponse created = new CaseResponse(
                2L, "New Case", "Civil", "Open",
                1L, "Arnold", 2L, "Eric",
                "2025-01-01", "", ""
        );
        when(caseService.createCase(any())).thenReturn(created);

        String body = """
                {
                  "title": "New Case",
                  "type": "Civil",
                  "lawyerId": 1,
                  "clientId": 2,
                  "filed": "2025-01-01",
                  "hearing": ""
                }
                """;

        mockMvc.perform(post("/api/cases")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(2));
    }

    @Test
    void createCase_emptyTitle_returns400() throws Exception {
        String body = """
                {
                  "title": "",
                  "type": "Civil",
                  "lawyerId": 1,
                  "clientId": 2,
                  "filed": "2025-01-01"
                }
                """;

        mockMvc.perform(post("/api/cases")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Case title is required."));
    }

    @Test
    void createCase_invalidType_returns400() throws Exception {
        String body = """
                {
                  "title": "Test",
                  "type": "Banana",
                  "lawyerId": 1,
                  "clientId": 2,
                  "filed": "2025-01-01"
                }
                """;

        mockMvc.perform(post("/api/cases")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void updateStatus_invalidStatus_returns400() throws Exception {
        String body = """
                { "status": "Finished" }
                """;

        mockMvc.perform(patch("/api/cases/1/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void getCase_notFound_returns404() throws Exception {
        when(caseService.getCase(999L))
                .thenThrow(new ApiException(HttpStatus.NOT_FOUND, "Case not found."));

        mockMvc.perform(get("/api/cases/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("Case not found."));
    }

    @Test
    void deleteCase_returns200WithMessage() throws Exception {
        mockMvc.perform(delete("/api/cases/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Case deleted successfully."));
    }
}
