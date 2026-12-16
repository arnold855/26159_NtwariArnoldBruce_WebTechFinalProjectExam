package com.lcms.controller;

import com.lcms.view.CaseRequest;
import com.lcms.view.CaseResponse;
import com.lcms.view.StatusRequest;
import com.lcms.service.CaseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cases")
public class CaseController {

    private final CaseService caseService;

    public CaseController(CaseService caseService) {
        this.caseService = caseService;
    }

    @GetMapping
    public ResponseEntity<List<CaseResponse>> getCases(
            @RequestParam(required = false) Long lawyerId,
            @RequestParam(required = false) Long clientId) {
        return ResponseEntity.ok(caseService.getCases(lawyerId, clientId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<CaseResponse> getCase(@PathVariable Long id) {
        return ResponseEntity.ok(caseService.getCase(id));
    }

    @PostMapping
    public ResponseEntity<CaseResponse> createCase(@Valid @RequestBody CaseRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(caseService.createCase(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CaseResponse> updateCase(
            @PathVariable Long id,
            @Valid @RequestBody CaseRequest req) {
        return ResponseEntity.ok(caseService.updateCase(id, req));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<CaseResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusRequest req) {
        return ResponseEntity.ok(caseService.updateStatus(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteCase(@PathVariable Long id) {
        caseService.deleteCase(id);
        return ResponseEntity.ok(Map.of("message", "Case deleted successfully."));
    }
}
