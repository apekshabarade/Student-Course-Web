# Student Course Registration System

A simple web application for managing student course registrations built with Node.js, Express, MongoDB, and EJS.

## Features

- **Student Management**: Register new students and view all registered students
- **Course Management**: Create courses and view all available courses
- **Course Registration**: Students can register for courses and drop courses
- **Capacity Management**: Tracks course enrollment and prevents over-enrollment
- **Modern UI**: Clean and responsive design

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB instance)
- npm or yarn

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with your MongoDB connection string:
```
MONGODB_URI=mongodb+srv://appu:apeksha@cluster0.xqw4wfq.mongodb.net/?appName=Cluster0
PORT=3000
```

## Running the Application

1. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
Student-Reg/
├── config/
│   └── database.js          # MongoDB connection configuration
├── models/
│   ├── Student.js           # Student model
│   └── Course.js            # Course model
├── routes/
│   ├── index.js             # Home route
│   ├── students.js          # Student routes
│   └── courses.js           # Course routes
├── views/
│   ├── partials/
│   │   ├── header.ejs       # Header partial
│   │   └── footer.ejs       # Footer partial
│   ├── index.ejs            # Home page
│   ├── students.ejs         # Students list
│   ├── register-student.ejs # Student registration form
│   ├── student-detail.ejs   # Student details page
│   ├── courses.ejs          # Courses list
│   ├── create-course.ejs    # Course creation form
│   ├── course-detail.ejs    # Course details page
│   └── error.ejs            # Error page
├── public/
│   └── css/
│       └── style.css        # Stylesheet
├── server.js                # Main server file
├── package.json             # Dependencies
└── README.md                # This file
```

## Usage

### Register a Student
1. Click on "Register Student" in the navigation
2. Fill in the student's name, email, and student ID
3. Submit the form

### Create a Course
1. Click on "Create Course" in the navigation
2. Fill in course details (code, name, instructor, credits, capacity)
3. Submit the form

### Register for a Course
1. Go to "Students" page
2. Click on "View Details" for a student
3. Select a course from the dropdown
4. Click "Register for Course"

### Drop a Course
1. Go to a student's detail page
2. Click "Drop" next to the course you want to remove

## Technologies Used

- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: Database (via Mongoose ODM)
- **EJS**: Template engine
- **CSS3**: Styling

## License

ISC

