package com.lcms.service;

import com.lcms.repository.CaseRepository;
import com.lcms.repository.UserRepository;
import com.lcms.view.StatsResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class StatsService {

    private final CaseRepository caseRepository;
    private final UserRepository userRepository;

    public StatsService(CaseRepository caseRepository, UserRepository userRepository) {
        this.caseRepository = caseRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public StatsResponse getStats() {
        long totalCases      = caseRepository.count();
        long openCases       = caseRepository.countByStatus("Open");
        long inProgressCases = caseRepository.countByStatus("In Progress");
        long closedCases     = caseRepository.countByStatus("Closed");
        long totalLawyers    = userRepository.countByRole("lawyer");
        long totalClients    = userRepository.countByRole("client");

        LocalDate today   = LocalDate.now();
        LocalDate in30    = today.plusDays(30);
        long upcomingHearings = caseRepository.countByHearingDateBetween(today, in30);

        int resolvedRate = totalCases > 0
                ? (int) (closedCases * 100 / totalCases)
                : 0;

        return new StatsResponse(
                totalCases, openCases, inProgressCases, closedCases,
                totalLawyers, totalClients, upcomingHearings, resolvedRate
        );
    }
}
