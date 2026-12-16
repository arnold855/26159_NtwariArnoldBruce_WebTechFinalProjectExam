package com.lcms.service;

import com.lcms.view.LoginRequest;
import com.lcms.view.RegisterRequest;
import com.lcms.view.UserResponse;
import com.lcms.view.UserSummary;
import com.lcms.model.User;
import com.lcms.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional
    public UserResponse register(RegisterRequest req) {
        String email = req.getEmail().trim().toLowerCase();

        if (userRepository.findByEmail(email).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "This email is already registered.");
        }

        User user = new User(
                req.getName().trim(),
                email,
                req.getPhone().trim(),
                passwordEncoder.encode(req.getPassword()),
                req.getRole()
        );

        User saved = userRepository.save(user);
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public UserResponse login(LoginRequest req) {
        String email = req.getEmail() == null ? "" : req.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED,
                        "Wrong email, password or account type."));

        boolean passwordMatches = passwordEncoder.matches(req.getPassword(), user.getPassword());
        boolean roleMatches = user.getRole().equals(req.getRole());

        if (!passwordMatches || !roleMatches) {
            throw new ApiException(HttpStatus.UNAUTHORIZED,
                    "Wrong email, password or account type.");
        }

        return toResponse(user);
    }

    @Transactional(readOnly = true)
    public List<UserSummary> getUsers(String role) {
        List<User> users = (role != null && !role.isBlank())
                ? userRepository.findByRole(role)
                : userRepository.findAll();

        return users.stream()
                .map(u -> new UserSummary(u.getId(), u.getName(), u.getRole()))
                .collect(Collectors.toList());
    }

    private UserResponse toResponse(User u) {
        return new UserResponse(u.getId(), u.getName(), u.getEmail(), u.getPhone(), u.getRole());
    }
}
