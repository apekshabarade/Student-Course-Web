const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Get all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().sort({ courseCode: 1 });
    res.render('courses', { courses, title: 'Courses' });
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

// Get course creation form
router.get('/create', (req, res) => {
  res.render('create-course', { title: 'Create Course' });
});

// Create a new course
router.post('/create', async (req, res) => {
  try {
    const { courseCode, courseName, instructor, credits, capacity } = req.body;
    const course = new Course({
      courseCode: courseCode.toUpperCase(),
      courseName,
      instructor,
      credits: parseInt(credits),
      capacity: parseInt(capacity)
    });
    await course.save();
    res.redirect('/courses');
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

// Get course details
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).render('error', { error: 'Course not found' });
    }
    res.render('course-detail', { course, title: course.courseCode });
  } catch (error) {
    res.render('error', { error: error.message });
  }
});

module.exports = router;

