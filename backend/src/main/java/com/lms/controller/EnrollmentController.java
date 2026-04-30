package com.lms.controller;

import com.lms.model.Enrollment;
import com.lms.repository.EnrollmentRepository;
import com.lms.service.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {
    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @PostMapping("/enroll/{courseId}")
    public ResponseEntity<?> enrollInCourse(@PathVariable Long courseId, Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        Long userId = userPrincipal.getId();

        if (enrollmentRepository.existsByUserIdAndCourseId(userId, courseId)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Already enrolled in this course"));
        }

        Enrollment enrollment = new Enrollment(userId, courseId, 0);
        enrollmentRepository.save(enrollment);
        return ResponseEntity.ok(Map.of("message", "Successfully enrolled in course"));
    }

    @GetMapping("/my-enrollments")
    public List<Enrollment> getMyEnrollments(Authentication authentication) {
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        return enrollmentRepository.findByUserId(userPrincipal.getId());
    }

    @GetMapping("/course/{courseId}")
    public List<Enrollment> getEnrollmentsByCourse(@PathVariable Long courseId) {
        return enrollmentRepository.findByCourseId(courseId);
    }

    @PutMapping("/{enrollmentId}/progress")
    public ResponseEntity<Enrollment> updateProgress(@PathVariable Long enrollmentId,
                                                   @RequestBody Map<String, Integer> progressData) {
        Optional<Enrollment> optionalEnrollment = enrollmentRepository.findById(enrollmentId);
        if (optionalEnrollment.isPresent()) {
            Enrollment enrollment = optionalEnrollment.get();
            enrollment.setProgress(progressData.get("progress"));
            return ResponseEntity.ok(enrollmentRepository.save(enrollment));
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{enrollmentId}")
    public ResponseEntity<?> unenroll(@PathVariable Long enrollmentId) {
        if (enrollmentRepository.existsById(enrollmentId)) {
            enrollmentRepository.deleteById(enrollmentId);
            return ResponseEntity.ok(Map.of("message", "Successfully unenrolled"));
        }
        return ResponseEntity.notFound().build();
    }
}
