package com.example.demo.dto;

public class CourseDTO {
    private Long id;
    private String name;
    private String instructor;
    private String category;
    private String schedule;

    public CourseDTO() {}

    public CourseDTO(Long id, String name, String instructor, String category, String schedule) {
        this.id = id;
        this.name = name;
        this.instructor = instructor;
        this.category = category;
        this.schedule = schedule;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getInstructor() { return instructor; }
    public void setInstructor(String instructor) { this.instructor = instructor; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getSchedule() { return schedule; }
    public void setSchedule(String schedule) { this.schedule = schedule; }
}
