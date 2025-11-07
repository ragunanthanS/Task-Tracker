package com.example.tasktracker.dto;

import java.time.LocalDate;

public record UpdateTaskRequest(String title, String description, LocalDate dueDate, Boolean completed) {}
