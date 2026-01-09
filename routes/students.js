const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Course = require('../models/Course');

// Register a new student
router.post('/register', async (req, res) => {
  try {
    const { name, email, studentId } = req.body;
    const student = new Student({ name, email, studentId });
    await student.save();
    res.redirect('/students');
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

// Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().populate('courses');
    res.render('students', { students, title: 'Students' });
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

// Get student registration form
router.get('/register', (req, res) => {
  res.render('register-student', { title: 'Register Student' });
});

// Get student details
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('courses');
    const allCourses = await Course.find().sort({ courseCode: 1 });
    
    if (!student) {
      return res.status(404).render('error', { error: 'Student not found' });
    }
    
    // Filter out courses the student is already enrolled in
    const availableCourses = allCourses.filter(course => 
      !student.courses.some(enrolledCourse => 
        enrolledCourse._id.toString() === course._id.toString()
      )
    );
    
    res.render('student-detail', { 
      student, 
      availableCourses,
      title: student.name 
    });
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

// Register student for a course
router.post('/:id/register-course', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    const course = await Course.findById(req.body.courseId);
    
    if (!student || !course) {
      return res.render('error', { error: 'Student or Course not found' });
    }
    
    if (student.courses.includes(course._id)) {
      return res.render('error', { error: 'Student is already registered for this course' });
    }
    
    if (course.enrolled >= course.capacity) {
      return res.render('error', { error: 'Course is full' });
    }
    
    student.courses.push(course._id);
    course.enrolled += 1;
    
    await student.save();
    await course.save();
    
    res.redirect(`/students/${student._id}`);
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

// Drop a course
router.post('/:id/drop-course', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    const course = await Course.findById(req.body.courseId);
    
    if (!student || !course) {
      return res.render('error', { error: 'Student or Course not found' });
    }
    
    student.courses = student.courses.filter(c => c.toString() !== course._id.toString());
    course.enrolled = Math.max(0, course.enrolled - 1);
    
    await student.save();
    await course.save();
    
    res.redirect(`/students/${student._id}`);
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

module.exports = router;

