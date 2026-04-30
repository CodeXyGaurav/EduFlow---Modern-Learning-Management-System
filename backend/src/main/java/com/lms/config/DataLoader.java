package com.lms.config;

import com.lms.model.Course;
import com.lms.model.User;
import com.lms.repository.CourseRepository;
import com.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create sample users if they don't exist
        if (userRepository.count() == 0) {
            User admin = new User("Admin User", "admin@lms.com",
                                passwordEncoder.encode("admin123"), User.Role.ADMIN);
            userRepository.save(admin);

            User teacher = new User("John Teacher", "teacher@lms.com",
                                  passwordEncoder.encode("teacher123"), User.Role.TEACHER);
            userRepository.save(teacher);

            User student = new User("Jane Student", "student@lms.com",
                                  passwordEncoder.encode("student123"), User.Role.STUDENT);
            userRepository.save(student);

            System.out.println("Sample users created (admin@lms.com, teacher@lms.com, student@lms.com)");
        }

        // Create sample courses if they don't exist
        if (courseRepository.count() == 0) {
            User teacher = userRepository.findByEmail("teacher@lms.com").orElse(null);
            if (teacher != null) {
                courseRepository.save(new Course("Introduction to Java",
                    "Learn the basics of Java programming language", teacher.getId()));
                courseRepository.save(new Course("Spring Boot Fundamentals",
                    "Master Spring Boot framework for web development", teacher.getId()));
                courseRepository.save(new Course("React.js for Beginners",
                    "Build modern web applications with React", teacher.getId()));
                System.out.println("Sample courses created");
            }
        }
    }
}
