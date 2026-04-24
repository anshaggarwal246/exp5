# Student Management System

A simple **MVC-based Student Management System** built with Node.js, Express, MongoDB, and EJS.

## Features

- ✅ Add, view, edit, and delete students
- ✅ MVC architecture (Models, Views, Controllers)
- ✅ RESTful routing
- ✅ Validation middleware (express-validator + Mongoose)
- ✅ EJS templating with partials
- ✅ Error handling middleware
- ✅ Pass/fail marks indicator

---

## Project Structure

```
student-management/
├── app.js                      # Entry point
├── package.json
├── controllers/
│   └── studentController.js    # Route logic (C in MVC)
├── models/
│   └── Student.js              # Mongoose schema (M in MVC)
├── routes/
│   └── studentRoutes.js        # RESTful routes
├── middleware/
│   ├── validateStudent.js      # Input validation
│   └── errorHandler.js         # Global error handler
├── views/                      # EJS templates (V in MVC)
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── students/
│   │   ├── index.ejs           # List all students
│   │   ├── show.ejs            # Student details
│   │   └── form.ejs            # Add / Edit form
│   └── error.ejs
└── public/
    └── css/style.css
```

---

## RESTful Routes

| Method | Route                  | Description         |
|--------|------------------------|---------------------|
| GET    | `/students`            | List all students   |
| GET    | `/students/new`        | Show create form    |
| POST   | `/students`            | Create a student    |
| GET    | `/students/:id`        | View a student      |
| GET    | `/students/:id/edit`   | Show edit form      |
| PUT    | `/students/:id`        | Update a student    |
| DELETE | `/students/:id`        | Delete a student    |

