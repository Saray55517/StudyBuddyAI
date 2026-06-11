package com.studybuddy.model;

import jakarta.persistence.*;

@Entity
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
private String dueDate;
private boolean completed;

public Long getId() { return id; }
public String getTitle() { return title; }
public String getDueDate() { return dueDate; }
public boolean isCompleted() { return completed; }
public void setId(Long id) { this.id = id; }
public void setTitle(String title) { this.title = title; }
public void setDueDate(String dueDate) { this.dueDate = dueDate; }
public void setCompleted(boolean completed) { this.completed = completed; }
}
