const express = require('express');
const upload = require('../middleware/uploadMiddleware');
const { analyzeResumeHandler } = require('../controllers/resumeController');

const router = express.Router();

// POST /api/analyze-resume
router.post('/analyze-resume', upload.single('resume'), analyzeResumeHandler);

// Handle multer errors (file size, wrong type)
router.use((err, req, res, next) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: 'File too large. Maximum size is 5MB.' });
  }
  if (err.message) {
    return res.status(400).json({ error: err.message });
  }
  next(err);
});

module.exports = router;
