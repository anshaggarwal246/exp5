const { body, validationResult } = require('express-validator');

const rules = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('rollNumber').trim().notEmpty().withMessage('Roll number is required'),
  body('course').notEmpty().withMessage('Course is required'),
  body('year').isInt({ min: 1, max: 4 }).withMessage('Year must be between 1 and 4'),
  body('marks').optional().isFloat({ min: 0, max: 100 }).withMessage('Marks must be between 0 and 100')
];

const validateStudent = [
  ...rules,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const isEdit = req.method === 'PUT';
      return res.status(400).render('students/form', {
        title: isEdit ? 'Edit Student' : 'Add Student',
        student: { ...req.body, _id: req.params?.id },
        errors: errors.array().map(e => e.msg),
        action: isEdit ? `/students/${req.params.id}?_method=PUT` : '/students',
        method: 'POST'
      });
    }
    next();
  }
];

module.exports = validateStudent;
