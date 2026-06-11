package com.studybuddy.controller;

import com.studybuddy.model.Exam;
import com.studybuddy.repository.ExamRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/exams")
@CrossOrigin(origins = "http://localhost:5173")
public class ExamController {
    private final ExamRepository repository;

    public ExamController(ExamRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Exam> findAll() {
        return repository.findAll();
    }

    @PostMapping
    public Exam create(@RequestBody Exam item) {
        return repository.save(item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
