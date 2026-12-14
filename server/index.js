const express = require('express');
const path = require('path');
const DB = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '..', 'public')));

// API Routes

// 1. Dashboard statistics
app.get('/api/stats', (req, res) => {
  try {
    const stats = DB.getStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Chapters summary
app.get('/api/chapters', (req, res) => {
  try {
    const chapters = DB.getChapters();
    res.json({ success: true, data: chapters });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 3. Questions list with filters
app.get('/api/questions', (req, res) => {
  try {
    const { chapter, topic, difficulty, search, page, limit } = req.query;
    const result = DB.getQuestions({
      chapter,
      topic,
      difficulty,
      search,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 20
    });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 4. Single question by ID
app.get('/api/question/:id', (req, res) => {
  try {
    const q = DB.getQuestionById(req.params.id);
    if (!q) {
      return res.status(404).json({ success: false, error: 'Question not found' });
    }
    res.json({ success: true, data: q });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 5. Answer a question (instant check)
app.post('/api/answer', (req, res) => {
  try {
    const { questionId, selectedAnswer } = req.body;
    if (!questionId || !selectedAnswer) {
      return res.status(400).json({ success: false, error: 'Missing questionId or selectedAnswer' });
    }
    const result = DB.recordAnswer({ questionId, selectedAnswer });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 6. Toggle bookmark
app.post('/api/bookmark/:id', (req, res) => {
  try {
    const result = DB.toggleBookmark(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 7. Get bookmarks
app.get('/api/bookmarks', (req, res) => {
  try {
    const { chapter, page, limit } = req.query;
    const result = DB.getBookmarks({
      chapter,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 20
    });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 8. Get wrong questions
app.get('/api/wrong-questions', (req, res) => {
  try {
    const { chapter, page, limit } = req.query;
    const result = DB.getWrongQuestions({
      chapter,
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 20
    });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 9. Remove / Master a wrong question
app.delete('/api/wrong-questions/:id', (req, res) => {
  try {
    const result = DB.removeWrongQuestion(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 10. Generate mock exam
app.post('/api/exam/generate', (req, res) => {
  try {
    const { count = 100, mode = 'balanced', chapter, sourceMode = 'core_only', coreRatio = 100 } = req.body;
    const exam = DB.generateExam({ count, mode, chapter, sourceMode, coreRatio });
    res.json({ success: true, data: exam });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 11. Submit mock exam
app.post('/api/exam/submit', (req, res) => {
  try {
    const { examId, timeSpentSeconds, userAnswers, title } = req.body;
    const result = DB.submitExam({ examId, timeSpentSeconds, userAnswers, title });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 12. Exam history
app.get('/api/exam/history', (req, res) => {
  try {
    const history = DB.getExamHistory();
    res.json({ success: true, data: history });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 13. Reset all user data
app.post('/api/reset', (req, res) => {
  try {
    const result = DB.resetUserData();
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Fallback to index.html for SPA
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Start server when run directly (local development)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 Ứng dụng Ôn thi Phòng thủ Mạng Chuyên sâu Cấp 3 đã khởi chạy!`);
    console.log(`🌐 Truy cập tại: http://localhost:${PORT}`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
