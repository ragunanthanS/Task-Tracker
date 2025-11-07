package com.example.tasktracker.controller;

import com.example.tasktracker.dto.CreateTaskRequest;
import com.example.tasktracker.dto.UpdateTaskRequest;
import com.example.tasktracker.entity.Task;
import com.example.tasktracker.entity.User;
import com.example.tasktracker.service.TaskService;
import com.example.tasktracker.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;
    private final UserService userService;

    public TaskController(TaskService taskService, UserService userService) {
        this.taskService = taskService; this.userService = userService;
    }

    private User currentUser(Authentication auth) {
        return userService.getByUsername(auth.getName());
    }

    @GetMapping
    public List<Task> list(Authentication auth) {
        return taskService.list(currentUser(auth));
    }

    @PostMapping
    public Task create(Authentication auth, @Valid @RequestBody CreateTaskRequest req) {
        return taskService.create(currentUser(auth), req);
    }

    @PutMapping("/{id}")
    public Task update(Authentication auth, @PathVariable Long id, @RequestBody UpdateTaskRequest req) {
        return taskService.update(currentUser(auth), id, req);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(Authentication auth, @PathVariable Long id) {
        taskService.delete(currentUser(auth), id);
        return ResponseEntity.noContent().build();
    }
}
