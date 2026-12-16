package com.lcms.controller;

import com.lcms.view.UserSummary;
import com.lcms.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<UserSummary>> getUsers(
            @RequestParam(required = false) String role) {
        return ResponseEntity.ok(userService.getUsers(role));
    }
}
