package com.lcms.service;

import com.lcms.model.LegalCase;
import com.lcms.model.User;
import com.lcms.repository.CaseRepository;
import com.lcms.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.time.LocalDate;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedDatabase(UserRepository userRepo, CaseRepository caseRepo) {
        return args -> {
            if (userRepo.count() > 0) return;

            BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

            User arnold  = userRepo.save(new User("Arnold Niyonzima",  "arnold.lawyer@gmail.com",    "0788111222",  encoder.encode("Lawyer123"),   "lawyer"));
            User alice   = userRepo.save(new User("Alice Uwase",        "alice.lawyer@lextrack.rw",   "0788222333",  encoder.encode("password123"), "lawyer"));
            User eric    = userRepo.save(new User("Eric Habimana",      "eric.client@lextrack.rw",    "0788333444",  encoder.encode("password123"), "client"));
            User diane   = userRepo.save(new User("Diane Mukamana",     "diane.client@lextrack.rw",   "0788444555",  encoder.encode("password123"), "client"));
            User janvier = userRepo.save(new User("irankunda janvier",  "irankundajanvier@gmail.com", "0780138022",  encoder.encode("12345678"),    "client"));
            User yannick = userRepo.save(new User("kamanzi yannick",    "kamanzi@gmail.com",          "0787373338",  encoder.encode("12345678"),    "client"));
            User kalisa  = userRepo.save(new User("kalisa beinven",     "kalisa@gmail.com",           "0788621239",  encoder.encode("12345678"),    "lawyer"));
            User cyiza   = userRepo.save(new User("cyiza kabila",       "cyiza@gmail.com",            "0784563212",  encoder.encode("123456789"),   "lawyer"));
            User kamili  = userRepo.save(new User("kamili eric",        "kamili@gmail.com",           "07978432111", encoder.encode("123456789"),   "client"));
            User juju    = userRepo.save(new User("juju",               "juj@gmail.com",              "0780946435",  encoder.encode("123456"),      "lawyer"));

            saveCase(caseRepo, "Land Boundary Dispute",       "Civil",     "Open",        arnold,  eric,    "2026-06-01", "2026-10-15", "Dispute between neighbours over a shared plot boundary.");
            saveCase(caseRepo, "Employment Contract Review",  "Labour",    "In Progress", arnold,  diane,   "2026-07-10", "2026-10-05", "Reviewing termination terms for wrongful dismissal claim.");
            saveCase(caseRepo, "Small Business Registration", "Corporate", "Closed",      alice,   eric,    "2026-04-20", null,         "Assisted with company registration paperwork.");
            saveCase(caseRepo, "Rental Agreement Conflict",   "Civil",     "Open",        alice,   diane,   "2026-08-02", "2026-11-01", "Tenant disputing early termination fees.");
            saveCase(caseRepo, "smith",                       "Criminal",  "In Progress", kalisa,  yannick, "2020-03-16", "2021-05-18", "killing");
            saveCase(caseRepo, "jones",                       "Civil",     "Open",        kalisa,  yannick, "2026-01-10", "2026-08-10", "civil");
            saveCase(caseRepo, "smith",                       "Labour",    "Closed",      kalisa,  yannick, "2026-08-10", "2026-10-08", "labour");
            saveCase(caseRepo, "violence",                    "Criminal",  "Open",        cyiza,   janvier, "2025-12-12", "2026-12-12", "violence");
            saveCase(caseRepo, "killing",                     "Criminal",  "Open",        cyiza,   kamili,  "2026-10-10", "2026-12-20", "violence");
            saveCase(caseRepo, "violence",                    "Criminal",  "Open",        cyiza,   eric,    "2026-10-11", "2026-10-29", "violence");

            System.out.println(">>> Sample data seeded successfully.");
        };
    }

    private void saveCase(CaseRepository repo, String title, String type, String status,
                          User lawyer, User client,
                          String filedStr, String hearingStr, String description) {
        LegalCase lc = new LegalCase();
        lc.setTitle(title);
        lc.setType(type);
        lc.setStatus(status);
        lc.setLawyer(lawyer);
        lc.setClient(client);
        lc.setFiledDate(LocalDate.parse(filedStr));
        lc.setHearingDate(hearingStr != null ? LocalDate.parse(hearingStr) : null);
        lc.setDescription(description);
        repo.save(lc);
    }
}
