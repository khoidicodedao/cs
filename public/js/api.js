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

// API Client for the application (auto-switches to 0ms static mode on static hosting like Netlify/Vercel/GitHub Pages)
const API = {
  staticOnly: false,

  async _fetchJson(url, options) {
    if (this.staticOnly) {
      throw new Error('STATIC_MODE');
    }
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      if (res.status === 404 || res.status === 405 || !contentType.includes('application/json')) {
        this.staticOnly = true;
      }
      throw new Error(`HTTP_${res.status}`);
    }
    const json = await res.json();
    return json.data;
  },

  async getStats() {
    return this._fetchJson('/api/stats');
  },

  async getChapters() {
    return this._fetchJson('/api/chapters');
  },

  async getQuestions(params = {}) {
    const query = cleanQueryParams(params);
    return this._fetchJson(`/api/questions?${query}`);
  },

  async getQuestion(id) {
    return this._fetchJson(`/api/question/${id}`);
  },

  async recordAnswer(questionId, selectedAnswer) {
    return this._fetchJson('/api/answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId, selectedAnswer })
    });
  },

  async toggleBookmark(questionId) {
    return this._fetchJson(`/api/bookmark/${questionId}`, { method: 'POST' });
  },

  async getBookmarks(params = {}) {
    const query = cleanQueryParams(params);
    return this._fetchJson(`/api/bookmarks?${query}`);
  },

  async getWrongQuestions(params = {}) {
    const query = cleanQueryParams(params);
    return this._fetchJson(`/api/wrong-questions?${query}`);
  },

  async removeWrongQuestion(questionId) {
    return this._fetchJson(`/api/wrong-questions/${questionId}`, { method: 'DELETE' });
  },

  async generateExam(options = {}) {
    return this._fetchJson('/api/exam/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(options)
    });
  },

  async submitExam(data) {
    return this._fetchJson('/api/exam/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  },

  async getExamHistory() {
    return this._fetchJson('/api/exam/history');
  },

  async resetData() {
    return this._fetchJson('/api/reset', { method: 'POST' });
  }
};

window.API = API;
