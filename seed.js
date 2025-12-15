const { connectDB, getCollection, closeDB } = require('./db');

// Sample course data
const sampleCourses = [
  {
    name: "Full Stack Web Development",
    code: "WEB-101",
    description: "Learn to build complete web applications from scratch using modern technologies. This comprehensive course covers both frontend and backend development.",
    duration: "12 weeks",
    level: "Intermediate",
    price: 299,
    instructor: "John Smith",
    topics: [
      "HTML5 & CSS3",
      "JavaScript ES6+",
      "React.js",
      "Node.js & Express",
      "MongoDB",
      "REST APIs",
      "Authentication & Security",
      "Deployment"
    ],
    prerequisites: [
      "Basic programming knowledge",
      "Understanding of HTML/CSS"
    ]
  },
  {
    name: "Python for Data Science",
    code: "DS-201",
    description: "Master Python programming for data analysis, visualization, and machine learning. Work with real-world datasets and build predictive models.",
    duration: "10 weeks",
    level: "Beginner",
    price: 249,
    instructor: "Dr. Sarah Johnson",
    topics: [
      "Python Fundamentals",
      "NumPy & Pandas",
      "Data Visualization (Matplotlib, Seaborn)",
      "Statistical Analysis",
      "Machine Learning Basics",
      "Scikit-learn",
      "Real-world Projects"
    ],
    prerequisites: [
      "No programming experience required"
    ]
  },
  {
    name: "Mobile App Development with React Native",
    code: "MOB-301",
    description: "Build cross-platform mobile applications for iOS and Android using React Native. Learn to create beautiful, performant mobile apps.",
    duration: "8 weeks",
    level: "Advanced",
    price: 349,
    instructor: "Michael Chen",
    topics: [
      "React Native Fundamentals",
      "Navigation & Routing",
      "State Management (Redux)",
      "Native Modules",
      "Push Notifications",
      "App Store Deployment",
      "Performance Optimization"
    ],
    prerequisites: [
      "JavaScript experience",
      "React.js knowledge recommended"
    ]
  },
  {
    name: "Cloud Computing with AWS",
    code: "CLOUD-401",
    description: "Learn to design, deploy, and manage applications on Amazon Web Services. Prepare for AWS certifications while gaining hands-on experience.",
    duration: "14 weeks",
    level: "Advanced",
    price: 399,
    instructor: "Emily Rodriguez",
    topics: [
      "EC2 & VPC",
      "S3 & CloudFront",
      "RDS & DynamoDB",
      "Lambda & Serverless",
      "CloudFormation",
      "Security & IAM",
      "Monitoring & Logging",
      "Cost Optimization"
    ],
    prerequisites: [
      "Linux command line",
      "Networking basics",
      "Programming experience"
    ]
  },
  {
    name: "UI/UX Design Fundamentals",
    code: "DES-101",
    description: "Master the principles of user interface and user experience design. Create beautiful, intuitive designs that users love.",
    duration: "6 weeks",
    level: "Beginner",
    price: 199,
    instructor: "Alex Turner",
    topics: [
      "Design Thinking",
      "Wireframing & Prototyping",
      "Figma/Adobe XD",
      "Color Theory",
      "Typography",
      "User Research",
      "Usability Testing",
      "Responsive Design"
    ],
    prerequisites: [
      "No design experience required"
    ]
  },
  {
    name: "DevOps Engineering",
    code: "OPS-501",
    description: "Learn modern DevOps practices including CI/CD, containerization, and infrastructure as code. Automate deployment pipelines and improve software delivery.",
    duration: "12 weeks",
    level: "Advanced",
    price: 449,
    instructor: "David Kumar",
    topics: [
      "Git & Version Control",
      "Docker & Kubernetes",
      "Jenkins/GitHub Actions",
      "Terraform",
      "Ansible",
      "Monitoring (Prometheus, Grafana)",
      "CI/CD Pipelines",
      "Security Best Practices"
    ],
    prerequisites: [
      "Linux administration",
      "Programming experience",
      "Cloud platform knowledge"
    ]
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to database
    await connectDB();
    const collection = getCollection();
    
    // Clear existing data
    const deleteResult = await collection.deleteMany({});
    console.log(`🗑️  Deleted ${deleteResult.deletedCount} existing courses`);
    
    // Insert sample data
    const result = await collection.insertMany(sampleCourses);
    console.log(`✅ Successfully inserted ${result.insertedCount} courses`);
    
    // Display inserted courses
    console.log('\n📚 Inserted courses:');
    sampleCourses.forEach((course, index) => {
      console.log(`   ${index + 1}. ${course.name} (${course.code})`);
    });
    
    console.log('\n✨ Database seeding completed successfully!');
    console.log('🚀 You can now start the server with: npm start');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await closeDB();
  }
}

// Run the seeder
seedDatabase();
