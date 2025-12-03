package com.example.demo.client;

import com.example.demo.dto.CourseDTO;
import com.example.demo.entity.Student;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Component
public class CourseClient {

    private final RestTemplate restTemplate;
    // Assuming course-service runs on 8000. Through gateway it might be different, but let's target direct for now or via gateway?
    // If we go via gateway (localhost:9090), we should use that. But usually internal communication might be direct or via gateway.
    // Let's assume direct for now to avoid loop issues if gateway is down, or better, use gateway URL if we want to test full flow.
    // However, the plan said "Connect course-service and demo".
    // Let's use the gateway URL if possible, or direct. Direct is safer for dev.
    private final String API_BASE_URL = "http://localhost:8000/api"; 

    public CourseClient() {
        this.restTemplate = new RestTemplate();
    }

    public void enrollStudent(Student student, Long courseId) {
        String url = API_BASE_URL + "/courses/enroll/";
        
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("course_id", courseId);
        requestBody.put("student_email", student.getEmail());
        requestBody.put("first_name", student.getFirstName());
        requestBody.put("last_name", student.getLastName());

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);

        restTemplate.postForEntity(url, request, Object.class);
    }

    public List<CourseDTO> getStudentCourses(String email) {
        String url = API_BASE_URL + "/students/email/" + email + "/courses/";
        
        ResponseEntity<CourseDTO[]> response = restTemplate.getForEntity(url, CourseDTO[].class);
        if (response.getBody() != null) {
            return Arrays.asList(response.getBody());
        }
        return List.of();
    }
}
