package com.studybuddy.model;

import jakarta.persistence.*;

@Entity
public class Exam {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
private String examDate;

public Long getId() { return id; }
public String getTitle() { return title; }
public String getExamDate() { return examDate; }
public void setId(Long id) { this.id = id; }
public void setTitle(String title) { this.title = title; }
public void setExamDate(String examDate) { this.examDate = examDate; }
}
