const Student = require('../models/Student');

// GET /students - List all students
exports.index = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.render('students/index', { students, title: 'All Students' });
  } catch (err) {
    next(err);
  }
};

// GET /students/new - Show create form
exports.newForm = (req, res) => {
  res.render('students/form', {
    title: 'Add Student',
    student: {},
    errors: [],
    action: '/students',
    method: 'POST'
  });
};

// POST /students - Create student
exports.create = async (req, res, next) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.redirect('/students');
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).render('students/form', {
        title: 'Add Student',
        student: req.body,
        errors,
        action: '/students',
        method: 'POST'
      });
    }
    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern)[0];
      return res.status(400).render('students/form', {
        title: 'Add Student',
        student: req.body,
        errors: [`${field} already exists`],
        action: '/students',
        method: 'POST'
      });
    }
    next(err);
  }
};

// GET /students/:id - Show single student
exports.show = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).render('error', { message: 'Student not found', status: 404 });
    res.render('students/show', { student, title: student.name });
  } catch (err) {
    next(err);
  }
};

// GET /students/:id/edit - Show edit form
exports.editForm = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).render('error', { message: 'Student not found', status: 404 });
    res.render('students/form', {
      title: 'Edit Student',
      student,
      errors: [],
      action: `/students/${student._id}?_method=PUT`,
      method: 'POST'
    });
  } catch (err) {
    next(err);
  }
};

// PUT /students/:id - Update student
exports.update = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!student) return res.status(404).render('error', { message: 'Student not found', status: 404 });
    res.redirect(`/students/${student._id}`);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).render('students/form', {
        title: 'Edit Student',
        student: { ...req.body, _id: req.params.id },
        errors,
        action: `/students/${req.params.id}?_method=PUT`,
        method: 'POST'
      });
    }
    next(err);
  }
};

// DELETE /students/:id - Delete student
exports.destroy = async (req, res, next) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/students');
  } catch (err) {
    next(err);
  }
};
