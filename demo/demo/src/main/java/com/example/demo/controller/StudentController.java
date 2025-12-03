package com.example.demo.controller;

import com.example.demo.entity.Student;
import com.example.demo.service.StudentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentService service;
    private final com.example.demo.client.CourseClient courseClient;

    public StudentController(StudentService service, com.example.demo.client.CourseClient courseClient) {
        this.service = service;
        this.courseClient = courseClient;
    }

    // Create student, optional universityId as query param
    @PostMapping
    public Student create(@RequestBody Student student, @RequestParam(required = false) Long universityId) {
        return service.create(student, universityId);
    }

    @GetMapping
    public List<Student> list() { return service.listAll(); }

    @GetMapping("/{id}")
    public Student get(@PathVariable Long id) { return service.getById(id).orElse(null); }

    // Update with optional universityId
    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student student, @RequestParam(required = false) Long universityId) {
        return service.update(id, student, universityId);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }

    @GetMapping("/search")
    public List<Student> search(@RequestParam String q) { return service.searchByName(q); }

    @GetMapping("/byUniversity")
    public List<Student> byUniversity(@RequestParam String name) { return service.byUniversityName(name); }

    @PostMapping("/{id}/enroll/{courseId}")
    public void enroll(@PathVariable Long id, @PathVariable Long courseId) {
        Student student = service.getById(id).orElseThrow(() -> new RuntimeException("Student not found"));
        courseClient.enrollStudent(student, courseId);
    }

    @GetMapping("/{id}/courses")
    public List<com.example.demo.dto.CourseDTO> getCourses(@PathVariable Long id) {
        Student student = service.getById(id).orElseThrow(() -> new RuntimeException("Student not found"));
        return courseClient.getStudentCourses(student.getEmail());
    }
}
