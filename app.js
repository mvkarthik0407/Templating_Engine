const express = require('express');
const path = require('path');
const { connectDB, getCollection } = require('./db');
const { ObjectId } = require('mongodb');

const app = express();
const PORT = 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, images, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes

// Home route - Display list of courses
app.get('/', async (req, res) => {
  try {
    const collection = getCollection();
    const courses = await collection.find({}).toArray();
    
    res.render('index', {
      title: 'Course Catalog',
      courses: courses
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load courses',
      error: error
    });
  }
});

// Course detail route - Display individual course
app.get('/course/:id', async (req, res) => {
  try {
    const collection = getCollection();
    const courseId = req.params.id;
    
    // Check if the ID is a valid ObjectId
    if (!ObjectId.isValid(courseId)) {
      return res.status(400).render('error', {
        title: 'Invalid Course',
        message: 'Invalid course ID',
        error: { message: 'The course ID format is invalid' }
      });
    }
    
    const course = await collection.findOne({ _id: new ObjectId(courseId) });
    
    if (!course) {
      return res.status(404).render('error', {
        title: 'Course Not Found',
        message: 'Course not found',
        error: { message: 'The requested course does not exist' }
      });
    }
    
    res.render('course', {
      title: course.name,
      course: course
    });
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load course details',
      error: error
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', {
    title: '404 - Not Found',
    message: 'Page not found',
    error: { message: 'The page you are looking for does not exist' }
  });
});

// Start server
async function startServer() {
  try {
    // Connect to database first
    await connectDB();
    
    // Then start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏹️  Shutting down server...');
  const { closeDB } = require('./db');
  await closeDB();
  process.exit(0);
});
