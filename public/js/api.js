// Helper to clean query params (avoid serializing undefined/null/all as strings)
function cleanQueryParams(params = {}) {
  const clean = {};
  for (const [key, val] of Object.entries(params)) {
    if (val !== undefined && val !== null && val !== '' && val !== 'all' && val !== 'undefined') {
      clean[key] = val;
    }
  }
  return new URLSearchParams(clean).toString();
}

// API Client for the application
const API = {
  async getStats() {
    const res = await fetch('/api/stats');
    const json = await res.json();
    return json.data;
  },

  async getChapters() {
    const res = await fetch('/api/chapters');
    const json = await res.json();
    return json.data;
  },

  async getQuestions(params = {}) {
    const query = cleanQueryParams(params);
    const res = await fetch(`/api/questions?${query}`);
    const json = await res.json();
    return json.data;
  },

  async getQuestion(id) {
    const res = await fetch(`/api/question/${id}`);
    const json = await res.json();
    return json.data;
  },

  async recordAnswer(questionId, selectedAnswer) {
    const res = await fetch('/api/answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId, selectedAnswer })
    });
    const json = await res.json();
    return json.data;
  },

  async toggleBookmark(questionId) {
    const res = await fetch(`/api/bookmark/${questionId}`, { method: 'POST' });
    const json = await res.json();
    return json.data;
  },

  async getBookmarks(params = {}) {
    const query = cleanQueryParams(params);
    const res = await fetch(`/api/bookmarks?${query}`);
    const json = await res.json();
    return json.data;
  },

  async getWrongQuestions(params = {}) {
    const query = cleanQueryParams(params);
    const res = await fetch(`/api/wrong-questions?${query}`);
    const json = await res.json();
    return json.data;
  },

  async removeWrongQuestion(questionId) {
    const res = await fetch(`/api/wrong-questions/${questionId}`, { method: 'DELETE' });
    const json = await res.json();
    return json.data;
  },

  async generateExam(options = {}) {
    const res = await fetch('/api/exam/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(options)
    });
    const json = await res.json();
    return json.data;
  },

  async submitExam(data) {
    const res = await fetch('/api/exam/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    return json.data;
  },

  async getExamHistory() {
    const res = await fetch('/api/exam/history');
    const json = await res.json();
    return json.data;
  },

  async resetData() {
    const res = await fetch('/api/reset', { method: 'POST' });
    const json = await res.json();
    return json.data;
  }
};

window.API = API;
