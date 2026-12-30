const router = require('express').Router();
const Course = require('../models/Course');

function validateFields(req, res, next) {
  const fields = ['title', 'description', 'instructorName', 'price',
                  'category', 'enrolledStudents'];
  const keys = Object.keys(req.body || {});
  if (!keys.length || keys.some(key => !fields.includes(key))) {
    return res.status(400).json({ error: 'Invalid course fields' });
  }
  for (const key of keys) {
    const numeric = ['price', 'enrolledStudents'].includes(key);
    if (typeof req.body[key] !== (numeric ? 'number' : 'string')) {
      return res.status(400).json({ error: 'Invalid type for ' + key });
    }
  }
  next();
}

router.post('/', validateFields, async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
});

router.get('/', async (req, res) => {
  res.json(await Course.find());
});

function sendCourse(res, course) {
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.json(course);
}

router.get('/:id', async (req, res) => {
  sendCourse(res, await Course.findById(req.params.id));
});

router.put('/:id', validateFields, async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id, { $set: req.body }, { new: true, runValidators: true }
  );
  sendCourse(res, course);
});

router.delete('/:id', async (req, res) => {
  sendCourse(res, await Course.findByIdAndDelete(req.params.id));
});

module.exports = router;
