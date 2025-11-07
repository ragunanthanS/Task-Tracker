package com.example.tasktracker.service;

import com.example.tasktracker.dto.CreateTaskRequest;
import com.example.tasktracker.dto.UpdateTaskRequest;
import com.example.tasktracker.entity.Task;
import com.example.tasktracker.entity.User;
import com.example.tasktracker.repo.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class TaskService {
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<Task> list(User user) {
        return taskRepository.findByUserOrderByDueDateAscIdAsc(user);
    }

    @Transactional
    public Task create(User user, CreateTaskRequest req) {
        Task t = Task.builder()
                .title(req.title())
                .description(req.description())
                .dueDate(req.dueDate())
                .completed(false)
                .user(user)
                .build();
        return taskRepository.save(t);
    }

    @Transactional
    public Task update(User user, Long id, UpdateTaskRequest req) {
        Task t = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));
        if (req.title() != null) t.setTitle(req.title());
        if (req.description() != null) t.setDescription(req.description());
        if (req.dueDate() != null) t.setDueDate(req.dueDate());
        if (req.completed() != null) t.setCompleted(req.completed());
        return t;
    }

    @Transactional
    public void delete(User user, Long id) {
        Task t = taskRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new IllegalArgumentException("Task not found"));
        taskRepository.delete(t);
    }
}
