package com.lcms.service;

import com.lcms.view.CaseRequest;
import com.lcms.view.CaseResponse;
import com.lcms.view.StatusRequest;
import com.lcms.model.LegalCase;
import com.lcms.model.User;
import com.lcms.repository.CaseRepository;
import com.lcms.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CaseService {

    private final CaseRepository caseRepository;
    private final UserRepository userRepository;

    public CaseService(CaseRepository caseRepository, UserRepository userRepository) {
        this.caseRepository = caseRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<CaseResponse> getCases(Long lawyerId, Long clientId) {
        List<LegalCase> cases;
        if (lawyerId != null) {
            cases = caseRepository.findByLawyerIdOrderById(lawyerId);
        } else if (clientId != null) {
            cases = caseRepository.findByClientIdOrderById(clientId);
        } else {
            cases = caseRepository.findAllByOrderById();
        }
        return cases.stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public CaseResponse getCase(Long id) {
        LegalCase lc = findOrThrow(id);
        return toResponse(lc);
    }

    @Transactional
    public CaseResponse createCase(CaseRequest req) {
        LegalCase lc = new LegalCase();
        applyRequest(lc, req, false);
        return toResponse(caseRepository.save(lc));
    }

    @Transactional
    public CaseResponse updateCase(Long id, CaseRequest req) {
        LegalCase lc = findOrThrow(id);
        applyRequest(lc, req, true);
        return toResponse(caseRepository.save(lc));
    }

    @Transactional
    public CaseResponse updateStatus(Long id, StatusRequest req) {
        LegalCase lc = findOrThrow(id);
        lc.setStatus(req.getStatus());
        return toResponse(caseRepository.save(lc));
    }

    @Transactional
    public void deleteCase(Long id) {
        if (!caseRepository.existsById(id)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Case not found.");
        }
        caseRepository.deleteById(id);
    }

    private void applyRequest(LegalCase lc, CaseRequest req, boolean isUpdate) {
        lc.setTitle(req.getTitle());
        lc.setType(req.getType());

        if (isUpdate && req.getStatus() != null && !req.getStatus().isBlank()) {
            lc.setStatus(req.getStatus());
        } else if (!isUpdate) {
            lc.setStatus("Open");
        }

        LocalDate filedDate = parseDate(req.getFiled(), "filed");
        if (filedDate.isAfter(LocalDate.now())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Filed date cannot be in the future.");
        }
        lc.setFiledDate(filedDate);

        String hearingStr = req.getHearing();
        if (hearingStr != null && !hearingStr.isBlank()) {
            LocalDate hearingDate = parseDate(hearingStr, "hearing");
            if (hearingDate.isBefore(filedDate)) {
                throw new ApiException(HttpStatus.BAD_REQUEST,
                        "Hearing date cannot be before the filing date.");
            }
            lc.setHearingDate(hearingDate);
        } else {
            lc.setHearingDate(null);
        }

        lc.setDescription(req.getDescription());

        User lawyer = userRepository.findById(req.getLawyerId())
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Lawyer not found."));
        if (!"lawyer".equals(lawyer.getRole())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Lawyer not found.");
        }
        lc.setLawyer(lawyer);

        User client = userRepository.findById(req.getClientId())
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST,
                        "Please choose a valid client."));
        if (!"client".equals(client.getRole())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Please choose a valid client.");
        }
        lc.setClient(client);
    }

    private LocalDate parseDate(String value, String field) {
        try {
            return LocalDate.parse(value);
        } catch (DateTimeParseException | NullPointerException e) {
            throw new ApiException(HttpStatus.BAD_REQUEST,
                    "Dates must be in the format YYYY-MM-DD.");
        }
    }

    private LegalCase findOrThrow(Long id) {
        return caseRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Case not found."));
    }

    private CaseResponse toResponse(LegalCase lc) {
        String hearing = lc.getHearingDate() != null ? lc.getHearingDate().toString() : "";
        return new CaseResponse(
                lc.getId(),
                lc.getTitle(),
                lc.getType(),
                lc.getStatus(),
                lc.getLawyer().getId(),
                lc.getLawyer().getName(),
                lc.getClient().getId(),
                lc.getClient().getName(),
                lc.getFiledDate().toString(),
                hearing,
                lc.getDescription()
        );
    }
}
