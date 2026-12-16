package com.lcms;

import com.lcms.controller.StatsController;
import com.lcms.service.StatsService;
import com.lcms.view.StatsResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StatsController.class)
class StatsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private StatsService statsService;

    @Test
    void getStats_returns200WithTotalCases() throws Exception {
        when(statsService.getStats()).thenReturn(
                new StatsResponse(10, 4, 3, 3, 2, 5, 1, 30)
        );

        mockMvc.perform(get("/api/stats"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalCases").value(10))
                .andExpect(jsonPath("$.totalLawyers").value(2))
                .andExpect(jsonPath("$.resolvedRate").value(30));
    }
}
