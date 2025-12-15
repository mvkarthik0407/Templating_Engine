# Express Templating Engine with EJS

A full-featured Express.js application using EJS templating engine and MongoDB for managing and displaying course information.

## 🚀 Features

- **Course Listing**: View all available courses in a beautiful grid layout
- **Course Details**: Dynamic individual pages for each course with complete information
- **MongoDB Integration**: Data stored in MongoDB with connection to `Templating_Engine` database
- **Responsive Design**: Mobile-friendly UI that works on all devices
- **EJS Templating**: Server-side rendering with EJS templates
- **Clean Architecture**: Organized code structure with separation of concerns

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) installed
- **MongoDB** installed and running on `localhost:27017`
- **npm** or **yarn** package manager

## 🛠️ Installation

1. **Navigate to the project directory:**
   ```powershell
   cd f:\Templating_Engine
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Make sure MongoDB is running:**
   ```powershell
   # Start MongoDB service (if not already running)
   # On Windows, MongoDB usually runs as a service
   # Or start manually:
   mongod
   ```

4. **Seed the database with sample data:**
   ```powershell
   npm run seed
   ```

## 🎯 Usage

### Start the server:

**Development mode (with auto-restart):**
```powershell
npm run dev
```

**Production mode:**
```powershell
npm start
```

The application will be available at: **http://localhost:3000**

## 📁 Project Structure

```
Templating_Engine/
├── app.js                 # Main Express application
├── db.js                  # MongoDB connection module
├── seed.js                # Database seeder script
├── package.json           # Project dependencies
├── views/                 # EJS templates
│   ├── index.ejs         # Course listing page
│   ├── course.ejs        # Individual course detail page
│   ├── error.ejs         # Error page
│   └── layout.ejs        # Base layout template
└── public/               # Static assets
    └── css/
        └── style.css     # Application styles
```

## 🗄️ Database Configuration

- **Database Name:** `Templating_Engine`
- **Collection Name:** `Engine`
- **Connection URI:** `mongodb://localhost:27017/`

The application connects to MongoDB using the native MongoDB driver and stores course data in the `Engine` collection.

## 📚 Available Routes

| Route | Description |
|-------|-------------|
| `GET /` | Display all courses in a grid layout |
| `GET /course/:id` | Display details for a specific course |
| `404` | Custom error page for non-existent routes |

## 🎨 Features Breakdown

### Course Listing Page (`/`)
- Grid layout showing all courses
- Each card displays:
  - Course name and code
  - Short description
  - Duration and level
  - Price
  - "View Details" button

### Course Detail Page (`/course/:id`)
- Complete course information:
  - Full description
  - Instructor name
  - Topics covered
  - Prerequisites
  - Pricing
  - Enrollment buttons

### Data Flow
```
MongoDB (Engine Collection) 
    ↓
Express Server (app.js)
    ↓
EJS Templates (views/)
    ↓
Browser (Rendered HTML)
```

## 🔧 Development

### Add New Courses

You can add courses directly to MongoDB or modify the `seed.js` file with your course data and run:

```powershell
npm run seed
```

### Sample Course Object Structure

```javascript
{
  name: "Course Name",
  code: "COURSE-CODE",
  description: "Course description",
  duration: "X weeks",
  level: "Beginner/Intermediate/Advanced",
  price: 299,
  instructor: "Instructor Name",
  topics: ["Topic 1", "Topic 2", ...],
  prerequisites: ["Prerequisite 1", ...]
}
```

## 🎯 NPM Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the server in production mode |
| `npm run dev` | Start the server with nodemon (auto-restart) |
| `npm run seed` | Seed the database with sample courses |

## 🛡️ Error Handling

The application includes comprehensive error handling:
- Invalid course IDs
- Non-existent courses (404)
- Database connection errors
- General server errors (500)

## 🌟 Technologies Used

- **Express.js** - Web application framework
- **EJS** - Embedded JavaScript templating
- **MongoDB** - NoSQL database
- **Node.js** - JavaScript runtime
- **CSS3** - Styling

## 📝 Notes

- The application uses native MongoDB driver (not Mongoose) for database operations
- All course IDs are MongoDB ObjectIds
- The server will automatically connect to MongoDB on startup
- Graceful shutdown is implemented to close database connections properly

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

ISC

---

**Happy Coding! 🚀**
