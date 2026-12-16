package com.lcms.repository;

import com.lcms.model.LegalCase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CaseRepository extends JpaRepository<LegalCase, Long> {

    List<LegalCase> findByLawyerIdOrderById(Long lawyerId);

    List<LegalCase> findByClientIdOrderById(Long clientId);

    List<LegalCase> findAllByOrderById();

    long countByStatus(String status);

    long countByHearingDateBetween(java.time.LocalDate from, java.time.LocalDate to);
}
