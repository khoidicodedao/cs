const fs = require('fs');
const path = require('path');
const os = require('os');

const DATA_DIR = path.join(__dirname, '..', 'data');
const QUESTIONS_FILE = path.join(DATA_DIR, 'questions.json');

// Check if DATA_DIR is writable (fails on Vercel Serverless read-only environment)
let isDataDirWritable = false;
try {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.accessSync(DATA_DIR, fs.constants.W_OK);
  isDataDirWritable = true;
} catch (e) {
  isDataDirWritable = false;
}

const USER_DATA_FILE = isDataDirWritable
  ? path.join(DATA_DIR, 'user_data.json')
  : path.join(os.tmpdir(), 'user_data.json');

// Load questions
let questions = [];
let questionsMtime = 0;

function reloadQuestionsIfNeeded() {
  try {
    if (fs.existsSync(QUESTIONS_FILE)) {
      const stat = fs.statSync(QUESTIONS_FILE);
      if (stat.mtimeMs !== questionsMtime) {
        questions = JSON.parse(fs.readFileSync(QUESTIONS_FILE, 'utf8'));
        questionsMtime = stat.mtimeMs;
      }
    } else {
      questions = require('../data/questions.json');
    }
  } catch (e) {
    try {
      questions = require('../data/questions.json');
    } catch (err) {
      console.error('Error reloading questions.json:', err);
    }
  }
}

reloadQuestionsIfNeeded();

// Helper to load user data safely
function loadUserData() {
  const defaultData = {
    stats: {
      totalAnswered: 0,
      totalCorrect: 0,
      totalIncorrect: 0,
      examsCompleted: 0
    },
    wrongQuestions: {}, // questionId -> { wrongCount, correctStreak, lastAttempt, lastWrongAnswer }
    bookmarks: {},      // questionId -> true
    history: {},        // questionId -> { lastAnswer, isCorrect, updatedAt }
    exams: []           // list of finished exams
  };

  if (!fs.existsSync(USER_DATA_FILE)) {
    // If running in tmpdir, attempt seeding from bundled data/user_data.json
    const bundledUserData = path.join(DATA_DIR, 'user_data.json');
    if (!isDataDirWritable && fs.existsSync(bundledUserData)) {
      try {
        const initial = fs.readFileSync(bundledUserData, 'utf8');
        fs.writeFileSync(USER_DATA_FILE, initial, 'utf8');
        return JSON.parse(initial);
      } catch (e) {
        saveUserData(defaultData);
        return defaultData;
      }
    } else {
      saveUserData(defaultData);
      return defaultData;
    }
  }

  try {
    const raw = fs.readFileSync(USER_DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      stats: { ...defaultData.stats, ...(parsed.stats || {}) },
      wrongQuestions: parsed.wrongQuestions || {},
      bookmarks: parsed.bookmarks || {},
      history: parsed.history || {},
      exams: parsed.exams || []
    };
  } catch (err) {
    console.error('Error reading user_data.json, creating fallback:', err);
    return defaultData;
  }
}

// Save user data atomically and safely
function saveUserData(data) {
  try {
    const tempFile = `${USER_DATA_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempFile, USER_DATA_FILE);
  } catch (err) {
    console.error('Error saving user data:', err);
  }
}

// Shuffle array utility (Fisher-Yates)
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const DB = {
  // Get all questions (optionally filter)
  getQuestions({ chapter, topic, difficulty, search, page = 1, limit = 20, ids = null } = {}) {
    reloadQuestionsIfNeeded();
    let result = questions;

    if (ids && Array.isArray(ids)) {
      const idSet = new Set(ids.map(Number));
      result = result.filter(q => idSet.has(q.id));
    }

    if (chapter && chapter !== 'all' && chapter !== 'undefined' && chapter !== 'null') {
      result = result.filter(q => q.chapter.toLowerCase() === chapter.toLowerCase());
    }

    if (topic && topic !== 'all' && topic !== 'undefined' && topic !== 'null') {
      result = result.filter(q => q.topic === topic);
    }

    if (difficulty && difficulty !== 'all' && difficulty !== 'undefined' && difficulty !== 'null') {
      result = result.filter(q => q.difficulty === difficulty);
    }

    if (search && search.trim()) {
      const qLower = search.trim().toLowerCase();
      result = result.filter(q => {
        if (q.question.toLowerCase().includes(qLower)) return true;
        if (q.topic.toLowerCase().includes(qLower)) return true;
        if (q.explanation && q.explanation.toLowerCase().includes(qLower)) return true;
        if (q.tip && q.tip.toLowerCase().includes(qLower)) return true;
        for (const optKey in q.options) {
          if (q.options[optKey].toLowerCase().includes(qLower)) return true;
        }
        return false;
      });
    }

    const total = result.length;
    const startIndex = (page - 1) * limit;
    const paginated = limit ? result.slice(startIndex, startIndex + limit) : result;

    const userData = loadUserData();

    // Attach user status to questions (isBookmarked, wrongCount, lastAnswer)
    const enriched = paginated.map(q => ({
      ...q,
      isBookmarked: Boolean(userData.bookmarks[q.id]),
      wrongCount: userData.wrongQuestions[q.id]?.wrongCount || 0,
      userHistory: userData.history[q.id] || null
    }));

    return {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: limit ? Math.ceil(total / limit) : 1,
      questions: enriched
    };
  },

  getQuestionById(id) {
    const q = questions.find(item => item.id === Number(id));
    if (!q) return null;
    const userData = loadUserData();
    return {
      ...q,
      isBookmarked: Boolean(userData.bookmarks[q.id]),
      wrongCount: userData.wrongQuestions[q.id]?.wrongCount || 0,
      userHistory: userData.history[q.id] || null
    };
  },

  getChapters() {
    reloadQuestionsIfNeeded();
    const userData = loadUserData();
    const chapterMap = {};

    questions.forEach(q => {
      if (!chapterMap[q.chapter]) {
        chapterMap[q.chapter] = {
          name: q.chapter,
          totalQuestions: 0,
          hardCount: 0,
          longestCount: 0,
          answered: 0,
          correct: 0,
          wrong: 0,
          topics: new Set()
        };
      }
      const c = chapterMap[q.chapter];
      c.totalQuestions++;
      if (q.isLongestCorrect || q.studyPriority === 'longest') {
        c.longestCount++;
      } else {
        c.hardCount++;
      }
      if (q.topic) c.topics.add(q.topic);

      const hist = userData.history[q.id];
      if (hist) {
        c.answered++;
        if (hist.isCorrect) c.correct++;
        else c.wrong++;
      }
    });

    return Object.values(chapterMap).map(c => ({
      ...c,
      topics: Array.from(c.topics),
      wrongQuestionsCount: Object.keys(userData.wrongQuestions).filter(qId => {
        const q = questions.find(item => item.id === Number(qId));
        return q && q.chapter === c.name && (userData.wrongQuestions[qId].wrongCount > 0);
      }).length,
      completionRate: c.totalQuestions ? Math.round((c.answered / c.totalQuestions) * 100) : 0,
      accuracyRate: c.answered ? Math.round((c.correct / c.answered) * 100) : 0
    }));
  },

  recordAnswer({ questionId, selectedAnswer }) {
    const q = questions.find(item => item.id === Number(questionId));
    if (!q) throw new Error('Question not found');

    const userData = loadUserData();
    const normalizedSelected = (selectedAnswer || '').trim().toUpperCase();
    const isCorrect = normalizedSelected === q.answer.trim().toUpperCase();

    userData.stats.totalAnswered++;
    if (isCorrect) {
      userData.stats.totalCorrect++;
    } else {
      userData.stats.totalIncorrect++;
    }

    // Update history
    userData.history[q.id] = {
      lastAnswer: normalizedSelected,
      isCorrect,
      updatedAt: new Date().toISOString()
    };

    // Update wrong questions tracking
    if (!isCorrect) {
      if (!userData.wrongQuestions[q.id]) {
        userData.wrongQuestions[q.id] = {
          wrongCount: 0,
          correctStreak: 0,
          lastAttempt: new Date().toISOString(),
          lastWrongAnswer: normalizedSelected
        };
      }
      userData.wrongQuestions[q.id].wrongCount++;
      userData.wrongQuestions[q.id].correctStreak = 0;
      userData.wrongQuestions[q.id].lastAttempt = new Date().toISOString();
      userData.wrongQuestions[q.id].lastWrongAnswer = normalizedSelected;
    } else {
      if (userData.wrongQuestions[q.id]) {
        userData.wrongQuestions[q.id].correctStreak = (userData.wrongQuestions[q.id].correctStreak || 0) + 1;
        userData.wrongQuestions[q.id].lastAttempt = new Date().toISOString();
      }
    }

    saveUserData(userData);

    return {
      questionId: q.id,
      selectedAnswer: normalizedSelected,
      isCorrect,
      correctAnswer: q.answer,
      explanation: q.explanation,
      tip: q.tip || '',
      isLongestCorrect: Boolean(q.isLongestCorrect),
      studyPriority: q.studyPriority || (q.isLongestCorrect ? 'longest' : 'hard'),
      lengthNote: q.lengthNote || '',
      difficulty: q.difficulty,
      wrongCount: userData.wrongQuestions[q.id]?.wrongCount || 0,
      correctStreak: userData.wrongQuestions[q.id]?.correctStreak || 0
    };
  },

  toggleBookmark(questionId) {
    const userData = loadUserData();
    const qId = Number(questionId);
    const newState = !userData.bookmarks[qId];

    if (newState) {
      userData.bookmarks[qId] = true;
    } else {
      delete userData.bookmarks[qId];
    }

    saveUserData(userData);
    return { questionId: qId, isBookmarked: newState };
  },

  getBookmarks({ chapter = 'all', page = 1, limit = 20 } = {}) {
    const userData = loadUserData();
    const bookmarkedIds = Object.keys(userData.bookmarks).map(Number);
    return this.getQuestions({ ids: bookmarkedIds, chapter, page, limit });
  },

  getWrongQuestions({ chapter = 'all', page = 1, limit = 20 } = {}) {
    const userData = loadUserData();
    const wrongIds = Object.keys(userData.wrongQuestions)
      .filter(id => userData.wrongQuestions[id].wrongCount > 0)
      .sort((a, b) => userData.wrongQuestions[b].wrongCount - userData.wrongQuestions[a].wrongCount)
      .map(Number);

    return this.getQuestions({ ids: wrongIds, chapter, page, limit });
  },

  removeWrongQuestion(questionId) {
    const userData = loadUserData();
    const qId = Number(questionId);
    if (userData.wrongQuestions[qId]) {
      delete userData.wrongQuestions[qId];
      saveUserData(userData);
    }
    return { success: true, questionId: qId };
  },

  generateExam({ count = 100, mode = 'balanced', chapter = null, sourceMode = 'core_only', coreRatio = 100 } = {}) {
    reloadQuestionsIfNeeded();
    let pool = [];
    count = Math.min(Math.max(Number(count) || 100, 10), questions.length);

    const pickByMode = (sourceList, targetCount) => {
      if (targetCount <= 0 || sourceList.length === 0) return [];
      const actualCount = Math.min(targetCount, sourceList.length);
      if (mode === 'hard') {
        return shuffle(sourceList.filter(q => !q.isLongestCorrect && q.studyPriority !== 'longest')).slice(0, actualCount);
      }
      if (mode === 'longest') {
        return shuffle(sourceList.filter(q => q.isLongestCorrect || q.studyPriority === 'longest')).slice(0, actualCount);
      }
      if (mode === 'wrong') {
        const userData = loadUserData();
        const wrongIds = new Set(
          Object.keys(userData.wrongQuestions)
            .filter(id => userData.wrongQuestions[id].wrongCount > 0)
            .map(Number)
        );
        return shuffle(sourceList.filter(q => wrongIds.has(q.id))).slice(0, actualCount);
      }
      if (mode === 'balanced') {
        const byChapter = {};
        sourceList.forEach(q => {
          const key = q.chapter + (q.id > 701 && q.topic ? `::${q.topic}` : '');
          if (!byChapter[key]) byChapter[key] = [];
          byChapter[key].push(q);
        });
        const selected = [];
        const totalQ = sourceList.length;
        for (const key in byChapter) {
          const chapQuestions = shuffle(byChapter[key]);
          const quota = Math.max(1, Math.round((chapQuestions.length / totalQ) * actualCount));
          selected.push(...chapQuestions.slice(0, quota));
        }
        let res = shuffle(selected);
        if (res.length > actualCount) {
          res = res.slice(0, actualCount);
        } else if (res.length < actualCount) {
          const resIds = new Set(res.map(q => q.id));
          const remaining = shuffle(sourceList.filter(q => !resIds.has(q.id)));
          res.push(...remaining.slice(0, actualCount - res.length));
        }
        return res;
      }
      return shuffle(sourceList).slice(0, actualCount);
    };

    if (mode === 'chapter' && chapter) {
      pool = shuffle(questions.filter(q => q.chapter.toLowerCase() === chapter.toLowerCase())).slice(0, count);
    } else {
      const coreList = questions.filter(q => q.id <= 701);
      const extList = questions.filter(q => q.id > 701);
      let pct = Number.isFinite(Number(coreRatio)) ? Math.min(100, Math.max(0, Number(coreRatio))) : 100;
      if (sourceMode === 'core_only') pct = 100;
      else if (sourceMode === 'ext_only') pct = 0;

      const desiredCore = Math.round((count * pct) / 100);
      const desiredExt = count - desiredCore;

      const pickedCore = pickByMode(coreList, desiredCore);
      const pickedExt = pickByMode(extList, desiredExt);
      pool = shuffle([...pickedCore, ...pickedExt]);

      // Fill remainder if one side had fewer matching questions (e.g. wrong bank)
      if (pool.length < count) {
        const usedIds = new Set(pool.map(q => q.id));
        const fallbackPool = pct === 100 ? coreList : (pct === 0 ? extList : questions);
        const extra = pickByMode(fallbackPool.filter(q => !usedIds.has(q.id)), count - pool.length);
        pool = shuffle([...pool, ...extra]);
      }
    }

    // Prepare exam questions: omit answer and explanation
    const examQuestions = pool.map((q, index) => ({
      examIndex: index + 1,
      id: q.id,
      originalNum: q.originalNum,
      chapter: q.chapter,
      topic: q.topic,
      question: q.question,
      images: q.images,
      options: q.options,
      difficulty: q.difficulty
    }));

    return {
      examId: 'exam_' + Date.now(),
      createdAt: new Date().toISOString(),
      totalQuestions: examQuestions.length,
      mode,
      chapter,
      questions: examQuestions
    };
  },

  submitExam({ examId, timeSpentSeconds, userAnswers = {}, title = 'Đề thi trắc nghiệm' }) {
    const userData = loadUserData();
    const details = [];
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    const chapterStats = {};

    for (const qIdStr in userAnswers) {
      const qId = Number(qIdStr);
      const q = questions.find(item => item.id === qId);
      if (!q) continue;

      if (!chapterStats[q.chapter]) {
        chapterStats[q.chapter] = { total: 0, correct: 0, wrong: 0 };
      }
      chapterStats[q.chapter].total++;

      const selected = (userAnswers[qIdStr] || '').trim().toUpperCase();
      const isUnanswered = !selected;
      const isCorrect = !isUnanswered && selected === q.answer.trim().toUpperCase();

      if (isUnanswered) {
        unansweredCount++;
        chapterStats[q.chapter].wrong++;
      } else if (isCorrect) {
        correctCount++;
        chapterStats[q.chapter].correct++;
      } else {
        incorrectCount++;
        chapterStats[q.chapter].wrong++;
      }

      // Record to overall history and wrong questions
      if (!isUnanswered) {
        userData.stats.totalAnswered++;
        if (isCorrect) {
          userData.stats.totalCorrect++;
        } else {
          userData.stats.totalIncorrect++;
        }

        userData.history[q.id] = {
          lastAnswer: selected,
          isCorrect,
          updatedAt: new Date().toISOString()
        };

        if (!isCorrect) {
          if (!userData.wrongQuestions[q.id]) {
            userData.wrongQuestions[q.id] = {
              wrongCount: 0,
              correctStreak: 0,
              lastAttempt: new Date().toISOString(),
              lastWrongAnswer: selected
            };
          }
          userData.wrongQuestions[q.id].wrongCount++;
          userData.wrongQuestions[q.id].correctStreak = 0;
          userData.wrongQuestions[q.id].lastAttempt = new Date().toISOString();
          userData.wrongQuestions[q.id].lastWrongAnswer = selected;
        } else if (userData.wrongQuestions[q.id]) {
          userData.wrongQuestions[q.id].correctStreak = (userData.wrongQuestions[q.id].correctStreak || 0) + 1;
        }
      }

      details.push({
        id: q.id,
        chapter: q.chapter,
        topic: q.topic,
        question: q.question,
        images: q.images,
        options: q.options,
        selectedAnswer: selected,
        correctAnswer: q.answer,
        isCorrect,
        isUnanswered,
        explanation: q.explanation,
        tip: q.tip || '',
        isLongestCorrect: Boolean(q.isLongestCorrect),
        studyPriority: q.studyPriority || (q.isLongestCorrect ? 'longest' : 'hard'),
        lengthNote: q.lengthNote || '',
        difficulty: q.difficulty
      });
    }

    const total = details.length;
    const scorePercent = total ? Math.round((correctCount / total) * 100) : 0;
    const isPassed = scorePercent >= 70; // 70% passing threshold standard

    userData.stats.examsCompleted++;

    const examRecord = {
      id: examId || ('exam_' + Date.now()),
      title: title || 'Đề thi 100 câu',
      timestamp: new Date().toISOString(),
      timeSpentSeconds: Number(timeSpentSeconds) || 0,
      total,
      correctCount,
      incorrectCount,
      unansweredCount,
      scorePercent,
      isPassed,
      chapterStats,
      details
    };

    userData.exams.unshift({
      id: examRecord.id,
      title: examRecord.title,
      timestamp: examRecord.timestamp,
      timeSpentSeconds: examRecord.timeSpentSeconds,
      total: examRecord.total,
      correctCount: examRecord.correctCount,
      scorePercent: examRecord.scorePercent,
      isPassed: examRecord.isPassed
    });

    // Keep at most 50 recent exams in summary list
    if (userData.exams.length > 50) {
      userData.exams = userData.exams.slice(0, 50);
    }

    saveUserData(userData);

    return examRecord;
  },

  getExamHistory() {
    const userData = loadUserData();
    return userData.exams;
  },

  getStats() {
    const userData = loadUserData();
    const totalQuestions = questions.length;
    const answeredCount = Object.keys(userData.history).length;
    const wrongCount = Object.keys(userData.wrongQuestions).filter(id => userData.wrongQuestions[id].wrongCount > 0).length;
    const bookmarksCount = Object.keys(userData.bookmarks).length;

    // Accuracy
    const totalAns = userData.stats.totalAnswered;
    const accuracy = totalAns ? Math.round((userData.stats.totalCorrect / totalAns) * 100) : 0;

    return {
      totalQuestions,
      answeredCount,
      coveragePercent: Math.round((answeredCount / totalQuestions) * 100),
      wrongQuestionsCount: wrongCount,
      bookmarksCount,
      examsCompleted: userData.stats.examsCompleted,
      totalAnswered: userData.stats.totalAnswered,
      totalCorrect: userData.stats.totalCorrect,
      totalIncorrect: userData.stats.totalIncorrect,
      accuracyPercent: accuracy,
      recentExams: userData.exams.slice(0, 5)
    };
  },

  resetUserData() {
    const freshData = {
      stats: { totalAnswered: 0, totalCorrect: 0, totalIncorrect: 0, examsCompleted: 0 },
      wrongQuestions: {},
      bookmarks: {},
      history: {},
      exams: []
    };
    saveUserData(freshData);
    return { success: true };
  }
};

module.exports = DB;

