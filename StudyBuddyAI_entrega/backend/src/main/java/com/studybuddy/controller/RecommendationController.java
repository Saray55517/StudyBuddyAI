package com.studybuddy.controller;

import com.studybuddy.repository.TaskRepository;
import com.studybuddy.repository.ExamRepository;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "http://localhost:5173")
public class RecommendationController {
    private final TaskRepository taskRepository;
    private final ExamRepository examRepository;

    public RecommendationController(TaskRepository taskRepository, ExamRepository examRepository) {
        this.taskRepository = taskRepository;
        this.examRepository = examRepository;
    }

    @GetMapping
    public List<Map<String, String>> getRecommendations() {
        List<Map<String, String>> response = new ArrayList<>();
        if (!taskRepository.findAll().isEmpty()) {
            response.add(Map.of("message", "Prioriza las tareas con fecha de entrega más cercana."));
        }
        if (!examRepository.findAll().isEmpty()) {
            response.add(Map.of("message", "Reserva tiempo de estudio para los próximos exámenes."));
        }
        if (response.isEmpty()) {
            response.add(Map.of("message", "Añade tareas y exámenes para obtener recomendaciones."));
        }
        return response;
    }
}
