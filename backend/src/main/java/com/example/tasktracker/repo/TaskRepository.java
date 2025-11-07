package com.example.tasktracker.repo;

import com.example.tasktracker.entity.Task;
import com.example.tasktracker.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUserOrderByDueDateAscIdAsc(User user);
    Optional<Task> findByIdAndUser(Long id, User user);
}
