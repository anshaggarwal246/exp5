const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const validateStudent = require('../middleware/validateStudent');

router.get('/',            studentController.index);
router.get('/new',         studentController.newForm);
router.post('/',           validateStudent, studentController.create);
router.get('/:id',         studentController.show);
router.get('/:id/edit',    studentController.editForm);
router.put('/:id',         validateStudent, studentController.update);
router.delete('/:id',      studentController.destroy);

module.exports = router;
