// Main Application Logic
window.App = {
  state: {
    theme: localStorage.getItem('theme') || 'light',
    sound: localStorage.getItem('sound') !== 'false',
    currentView: 'dashboard',
    stats: null,
    chapters: [],
    
    // Chapter study state
    study: {
      chapter: 'CCNA',
      topic: 'all',
      difficulty: 'all',
      priority: 'smart_order', // 'smart_order' (Khó trước -> Dài sau), 'hard', 'longest', 'original'
      docFilter: 'all', // 'all', 'not_in_qa', 'in_qa', 'diff_ans'
      mode: 'practice', // 'practice', 'memorize', 'list', 'flashcard'
      allChapterQuestions: [],
      questions: [],
      currentIndex: 0,
      currentResult: null,
      isFlipped: false,
      showTip: true, // Mặc định hiển thị sẵn Mẹo nhớ nhanh & Suy luận ở lúc học để dễ nhớ
      showChapterGuide: false, // Mặc định thu gọn cẩm nang để ưu tiên hiện câu hỏi ngay lập tức trên điện thoại
      shuffleOptions: false, // Cho phép đảo vị trí A, B, C, D ngay lúc luyện tập
      hideLengthTags: localStorage.getItem('hideLengthTags') === 'true' // Ẩn các tag/gợi ý "đáp án dài là đúng" để tự kiểm tra
    },

    // Guide view state
    guide: {
      chapter: 'CCNA'
    },

    // Confused / similar questions state
    confused: {
      clusterId: 'siem_deploy',
      sourceFilter: 'all', // 'all' | 'orig' | 'related'
      mode: 'list', // 'list' | 'practice'
      shuffleOptions: false,
      currentIndex: 0,
      currentResult: null,
      questions: []
    },

    // Exam state
    exam: {
      active: false,
      examId: null,
      title: 'Đề thi 100 câu',
      questions: [],
      currentIndex: 0,
      userAnswers: {},
      flagged: {},
      timerSeconds: 90 * 60,
      initialTimerSeconds: 90 * 60,
      timerInterval: null,
      lastResult: null
    },

    // Wrong questions bank
    wrongBank: {
      chapter: 'all',
      priority: 'smart_order',
      questions: [],
      page: 1,
      total: 0
    },

    // Bookmarks
    bookmarks: {
      chapter: 'all',
      priority: 'smart_order',
      questions: [],
      page: 1,
      total: 0
    },

    // Search
    search: {
      query: '',
      chapter: 'all',
      difficulty: 'all',
      priority: 'smart_order',
      questions: [],
      total: 0
    }
  },

  async init() {
    this.applyTheme(this.state.theme);
    if (window.AudioManager) window.AudioManager.enabled = this.state.sound;
    this.updateSoundIcon();

    this.bindEvents();
    await this.refreshGlobalData();
    this.navigate('dashboard');
  },

  // Fallback to static QUESTION_BANK if backend is not reachable
  getStaticQuestions() {
    const raw = window.QUESTION_BANK || [];
    const localWrong = JSON.parse(localStorage.getItem('local_wrong') || '{}');
    const localBookmarks = JSON.parse(localStorage.getItem('local_bookmarks') || '{}');
    const localHistory = JSON.parse(localStorage.getItem('local_history') || '{}');
    return raw.map(q => ({
      ...q,
      isBookmarked: Boolean(localBookmarks[q.id]),
      wrongCount: localWrong[q.id] || 0,
      userHistory: localHistory[q.id] || null
    }));
  },

  enrichQuestionsWithTips(list = []) {
    const bank = this.getStaticQuestions();
    const map = new Map(bank.map(item => [item.id, item]));
    return list.map(q => {
      const staticQ = map.get(q.id) || {};
      const merged = {
        ...q,
        options: q.options || staticQ.options || {},
        answer: q.answer || staticQ.answer || 'A',
        originalAnswer: q.originalAnswer || staticQ.answer || q.answer || 'A',
        explanation: staticQ.explanation || q.explanation || '',
        tip: staticQ.tip || q.tip || '',
        isLongestCorrect: typeof staticQ.isLongestCorrect === 'boolean' ? staticQ.isLongestCorrect : Boolean(q.isLongestCorrect),
        studyPriority: staticQ.studyPriority || q.studyPriority || (q.isLongestCorrect ? 'longest' : 'hard'),
        lengthNote: staticQ.lengthNote || q.lengthNote || '',
        inQaDoc: typeof staticQ.inQaDoc === 'boolean' ? staticQ.inQaDoc : Boolean(q.inQaDoc),
        qaDocNum: staticQ.qaDocNum || q.qaDocNum || null,
        altDocDiff: staticQ.altDocDiff || q.altDocDiff || null,
        optionNotes: q.optionNotes || staticQ.optionNotes || null,
        multiAnswers: q.multiAnswers || staticQ.multiAnswers || null,
        nearOriginal: q.nearOriginal || staticQ.nearOriginal || null,
        supTopic: q.supTopic || staticQ.supTopic || null
      };
      return merged;
    });
  },

  renderOptionNoteBadge(q, optKey) {
    const note = q && q.optionNotes && q.optionNotes[optKey];
    if (!note) return '';
    const isWarn = note.includes('⚠️');
    return `<span class="opt-diff-note ${isWarn ? 'is-warn' : 'is-std'}">${this.formatRichText(note)}</span>`;
  },

  // Shuffle options A, B, C, D so the user doesn't memorize letter positions (just like the real exam)
  shuffleQuestionOptions(q) {
    const bank = this.getStaticQuestions();
    const canonical = bank.find(item => item.id === q.id) || q;
    const origOptions = canonical.options || q.options || {};
    const origOptionNotes = canonical.optionNotes || q.optionNotes || null;
    const origAnswer = (canonical.answer || q.originalAnswer || q.answer || 'A').trim().toUpperCase();
    const entries = Object.entries(origOptions);
    if (entries.length <= 1) return { ...q };

    const letters = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, entries.length);
    let shuffled = [...entries];

    // Fisher-Yates shuffle, trying to avoid keeping the exact same order
    for (let attempt = 0; attempt < 4; attempt++) {
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      const samePos = shuffled.every((entry, idx) => entry[0] === letters[idx]);
      if (!samePos) break;
    }

    const newOptions = {};
    const newOptionNotes = origOptionNotes ? {} : null;
    const optionKeyMap = {}; // NewLetter -> OriginalLetter
    let newAnswer = origAnswer;

    shuffled.forEach(([origKey, text], idx) => {
      const newKey = letters[idx];
      newOptions[newKey] = text;
      optionKeyMap[newKey] = origKey;
      if (origOptionNotes && origOptionNotes[origKey]) {
        newOptionNotes[newKey] = origOptionNotes[origKey];
      }
      if (origKey.toUpperCase() === origAnswer) {
        newAnswer = newKey;
      }
    });

    return {
      ...q,
      options: newOptions,
      optionNotes: newOptionNotes,
      answer: newAnswer,
      originalAnswer: origAnswer,
      optionKeyMap,
      isOptionsShuffled: true
    };
  },

  applyPriorityFilterAndSort(list = [], priority = 'smart_order', docFilter = 'all') {
    let enriched = this.enrichQuestionsWithTips(list);
    if (docFilter === 'not_in_qa') {
      enriched = enriched.filter(q => !q.inQaDoc);
    } else if (docFilter === 'in_qa') {
      enriched = enriched.filter(q => Boolean(q.inQaDoc));
    } else if (docFilter === 'diff_ans') {
      enriched = enriched.filter(q => Boolean(q.altDocDiff));
    }
    if (priority === 'hard') {
      return enriched.filter(q => !q.isLongestCorrect && q.studyPriority !== 'longest');
    }
    if (priority === 'longest') {
      return enriched.filter(q => q.isLongestCorrect || q.studyPriority === 'longest');
    }
    if (priority === 'original') {
      return [...enriched].sort((a, b) => a.id - b.id);
    }
    // 'smart_order': Khó phân loại (hard) xếp lên đầu để học trước, Đáp án dài là đúng (longest) đẩy xuống cuối cùng để học sau
    return [...enriched].sort((a, b) => {
      const aLong = (a.isLongestCorrect || a.studyPriority === 'longest') ? 1 : 0;
      const bLong = (b.isLongestCorrect || b.studyPriority === 'longest') ? 1 : 0;
      if (aLong !== bLong) return aLong - bLong;
      return a.id - b.id;
    });
  },

  renderPriorityTag(q, force = false) {
    if (this.state.study.hideLengthTags && !force) return '';
    const isLongest = q.isLongestCorrect || q.studyPriority === 'longest';
    if (isLongest) {
      return `<span class="tag tag-purple" title="Câu này đáp án dài nhất là đúng — Để học sau cùng">📏 Đáp án dài là ĐÚNG (Học sau)</span>`;
    }
    return `<span class="tag tag-orange" title="Không dùng mẹo câu dài được — Ưu tiên học trước">🔥 Khó phân loại (Học trước)</span>`;
  },

  formatOptionText(text) {
    if (!text) return '';
    const str = String(text);
    // Format multi-command Cisco CLI options onto clean lines for easy visual comparison
    if (str.includes(' ! ') || /(Switch|SW\d|Router|R\d+)\([a-z0-9-]+\)#/i.test(str)) {
      const escaped = str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      const lines = escaped
        .replace(/\s+!\s+/g, '\n!\n')
        .replace(/\s+((?:Switch[A-Z]?|SW\d+|Router|R\d+)\([a-z0-9-]+\)#)/gi, '\n$1')
        .replace(/\s+(interface\s+(?:FastEthernet|GigabitEthernet|fa|gi)\S+)/gi, '\n$1')
        .replace(/\s+(ipv6\s+route\s+)/gi, '\n$1')
        .replace(/\s+(ipv6\s+unicast-routing)/gi, '\n$1')
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean);
      if (lines.length > 1) {
        return lines.map(l => `<span class="cli-line">${l}</span>`).join('');
      }
    }
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },

  async refreshGlobalData() {
    try {
      const [stats, chapters] = await Promise.all([
        API.getStats().catch(() => null),
        API.getChapters().catch(() => null)
      ]);

      if (stats && chapters) {
        // Enrich chapters with hardCount & longestCount from static bank if needed
        const bank = this.getStaticQuestions();
        this.state.stats = stats;
        this.state.chapters = chapters.map(c => {
          if (typeof c.hardCount === 'number' && typeof c.longestCount === 'number') return c;
          const chapQs = bank.filter(q => q.chapter === c.name);
          const longestCount = chapQs.filter(q => q.isLongestCorrect || q.studyPriority === 'longest').length;
          return {
            ...c,
            longestCount,
            hardCount: chapQs.length - longestCount
          };
        });
      } else {
        // Fallback calculation from static QUESTION_BANK
        this.computeStaticStatsAndChapters();
      }
    } catch (err) {
      this.computeStaticStatsAndChapters();
    }

    this.updateBadges();
    if (this.state.currentView === 'dashboard') {
      this.renderDashboard();
    }
  },

  computeStaticStatsAndChapters() {
    const questions = this.getStaticQuestions();
    const chapterMap = {};
    const localWrong = JSON.parse(localStorage.getItem('local_wrong') || '{}');
    const localBookmarks = JSON.parse(localStorage.getItem('local_bookmarks') || '{}');
    const localHistory = JSON.parse(localStorage.getItem('local_history') || '{}');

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
      if (localHistory[q.id]) {
        c.answered++;
        if (localHistory[q.id].isCorrect) c.correct++;
        else c.wrong++;
      }
    });

    this.state.chapters = Object.values(chapterMap).map(c => ({
      ...c,
      topics: Array.from(c.topics),
      wrongQuestionsCount: Object.keys(localWrong).filter(qId => {
        const q = questions.find(item => item.id === Number(qId));
        return q && q.chapter === c.name && localWrong[qId] > 0;
      }).length,
      completionRate: c.totalQuestions ? Math.round((c.answered / c.totalQuestions) * 100) : 0,
      accuracyRate: c.answered ? Math.round((c.correct / c.answered) * 100) : 0
    }));

    const totalAnswered = Object.keys(localHistory).length;
    const totalCorrect = Object.values(localHistory).filter(h => h && h.isCorrect).length;
    this.state.stats = {
      totalQuestions: questions.length,
      answeredCount: totalAnswered,
      coveragePercent: questions.length ? Math.round((totalAnswered / questions.length) * 100) : 0,
      accuracyPercent: totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
      wrongQuestionsCount: Object.keys(localWrong).length,
      bookmarksCount: Object.keys(localBookmarks).length,
      examsCompleted: JSON.parse(localStorage.getItem('local_exams') || '[]').length,
      recentExams: JSON.parse(localStorage.getItem('local_exams') || '[]').slice(0, 5)
    };
  },

  updateBadges() {
    const wrongBadge = document.getElementById('nav-wrong-badge');
    const bookmarkBadge = document.getElementById('nav-bookmark-badge');

    if (wrongBadge && this.state.stats) {
      const count = this.state.stats.wrongQuestionsCount || 0;
      wrongBadge.textContent = count;
      wrongBadge.style.display = count > 0 ? 'inline-block' : 'none';
    }

    if (bookmarkBadge && this.state.stats) {
      const count = this.state.stats.bookmarksCount || 0;
      bookmarkBadge.textContent = count;
      bookmarkBadge.style.display = count > 0 ? 'inline-block' : 'none';
    }
  },

  // Navigation router
  navigate(viewName, params = {}) {
    if (this.state.exam.active && viewName !== 'exam') {
      if (!confirm('Bạn đang trong bài thi thử! Bạn có chắc muốn thoát không? Tiến trình thi sẽ bị hủy.')) {
        return;
      }
      this.clearExamTimer();
      this.state.exam.active = false;
    }

    this.state.currentView = viewName;
    document.querySelectorAll('.view-panel').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));

    const navBtn = document.querySelector(`[data-nav="${viewName}"]`);
    if (navBtn) navBtn.classList.add('active');

    const viewEl = document.getElementById(`view-${viewName}`);
    if (viewEl) viewEl.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });

    switch (viewName) {
      case 'dashboard':
        this.renderDashboard();
        break;
      case 'study':
        if (params.chapter) this.state.study.chapter = params.chapter;
        this.loadChapterQuestions();
        break;
      case 'exam-setup':
        this.renderExamSetup();
        break;
      case 'exam':
        this.renderExamQuestion();
        break;
      case 'exam-result':
        this.renderExamResult();
        break;
      case 'wrong-questions':
        this.loadWrongQuestions();
        break;
      case 'bookmarks':
        this.loadBookmarks();
        break;
      case 'search':
        this.renderSearch();
        break;
      case 'guide':
        if (params.chapter) this.state.guide.chapter = params.chapter;
        this.renderGuideView();
        break;
      case 'confused':
        if (params.clusterId) this.state.confused.clusterId = params.clusterId;
        this.renderConfusedView();
        break;
      case 'soc-dfir': {
        const iframe = document.getElementById('soc-dfir-iframe');
        if (iframe && !iframe.getAttribute('src')) {
          iframe.setAttribute('src', 'On_thi_SOC_DFIR_tuong_tac.html');
        }
        break;
      }
    }
  },

  renderChapterGuideCard(chapterName, isStudyInline = false) {
    const guides = window.CHAPTER_GUIDES || {};
    const g = guides[chapterName];
    if (!g) return '';

    const isOpen = isStudyInline ? this.state.study.showChapterGuide : true;

    const signsHtml = (g.goldenSigns || []).map(s => `
      <div class="golden-sign-card">
        <div class="golden-sign-top">
          <span class="golden-sign-key">🎯 ${s.sign}</span>
          <span class="tag tag-green" style="font-size: 0.68rem;">${s.accuracy}</span>
        </div>
        <div class="golden-sign-desc">${s.meaning}</div>
      </div>
    `).join('');

    const topicsHtml = (g.coreTopics || []).map(t => `
      <div class="core-topic-box">
        <h5>📌 ${t.topic}</h5>
        <ul class="core-topic-list">
          ${(t.points || []).map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
    `).join('');

    const m30 = g.missing30;
    const missing30Html = m30 ? `
      <div class="missing30-section">
        <div class="missing30-header">
          <div style="font-size: 0.82rem; font-weight: 800; color: #7c3aed; text-transform: uppercase;">
            🔮 Dự Đoán 30% Câu Hỏi Khuyết Do AI Ra Đề & Kiến Thức Học Bù
          </div>
          <span class="tag tag-purple" style="font-size: 0.72rem;">${m30.estimatedMissing}</span>
        </div>
        <div class="missing30-pattern">
          <strong>🤖 Dấu vết AI ở chương này:</strong> ${m30.aiPattern}
        </div>
        ${(m30.predictedTopics || []).map(pt => `
          <div class="core-topic-box missing30-topic-box">
            <h5>🔮 ${pt.topic}</h5>
            <ul class="core-topic-list">
              ${(pt.points || []).map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="study-guide-banner" style="margin-bottom: 0.9rem;">
        <div class="study-guide-header">
          <div class="study-guide-title">
            <span>📚</span>
            <span>${g.title} — Kiến Thức Cần Học & Dấu Hiệu Đáp Án Đúng</span>
          </div>
          <div style="display: flex; gap: 0.4rem;">
            ${isStudyInline ? `
              <button type="button" class="btn btn-secondary btn-sm" onclick="App.toggleStudyChapterGuide()">
                ${isOpen ? 'Thu gọn cẩm nang ▲' : 'Mở xem Dấu hiệu Đúng & 30% Câu Khuyết ▼'}
              </button>
            ` : `
              <button type="button" class="btn btn-primary btn-sm" onclick="App.startStudyChapter('${chapterName}', 'hard')">
                🔥 Học câu khó chương ${chapterName}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="App.startChapterExam('${chapterName}')">
                📝 Thi chương ${chapterName} (Đảo A-B-C-D)
              </button>
            `}
          </div>
        </div>
        ${isOpen ? `
          <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0.45rem 0 0.6rem; line-height: 1.5;">
            ${g.overview}
          </p>
          <div style="font-size: 0.8rem; font-weight: 800; color: var(--color-success-text); text-transform: uppercase; margin-top: 0.5rem;">
            🎯 Mẹo Dấu Hiệu Vàng (Thấy từ khóa này ở đáp án là CHỌN NGAY):
          </div>
          <div class="golden-signs-grid">
            ${signsHtml}
          </div>
          <div style="font-size: 0.8rem; font-weight: 800; color: var(--accent-primary); text-transform: uppercase; margin-top: 0.85rem;">
            📖 Tóm Tắt Kiến Thức 70% Đã Lộ Trong Ngân Hàng:
          </div>
          ${topicsHtml}
          ${missing30Html}
        ` : ''}
      </div>
    `;
  },

  renderGuideView() {
    const tabsEl = document.getElementById('guide-chapter-tabs');
    const contentEl = document.getElementById('guide-content-container');
    if (!tabsEl || !contentEl) return;

    const guides = window.CHAPTER_GUIDES || {};
    const aiStrategy = window.AI_EXAM_STRATEGY || null;
    const chapNames = Object.keys(guides);
    const activeChap = this.state.guide.chapter || 'CCNA';

    tabsEl.innerHTML = `
      <button type="button" class="study-pill ${activeChap === 'all' ? 'active' : ''}" onclick="App.selectGuideChapter('all')">
        📚 Xem tất cả 9 Chương
      </button>
      ${chapNames.map(name => `
        <button type="button" class="study-pill ${activeChap === name ? 'active' : ''}" onclick="App.selectGuideChapter('${name}')">
          ${name}
        </button>
      `).join('')}
    `;

    const aiStrategyHtml = aiStrategy ? `
      <div class="ai-strategy-card" style="margin-bottom: 1rem;">
        <div class="ai-strategy-title">${aiStrategy.title}</div>
        <p class="ai-strategy-summary">${aiStrategy.summary}</p>
        <div class="golden-signs-grid">
          ${(aiStrategy.rules || []).map(r => `
            <div class="golden-sign-card">
              <div style="font-size: 0.82rem; font-weight: 700; color: #7c3aed;">${r.name}</div>
              <div class="golden-sign-desc">${r.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    if (activeChap === 'all') {
      contentEl.innerHTML = aiStrategyHtml + chapNames.map(name => this.renderChapterGuideCard(name, false)).join('');
    } else {
      contentEl.innerHTML = aiStrategyHtml + this.renderChapterGuideCard(activeChap, false);
    }
  },

  selectGuideChapter(chapterName) {
    this.state.guide.chapter = chapterName;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderGuideView();
  },

  toggleStudyChapterGuide() {
    this.state.study.showChapterGuide = !this.state.study.showChapterGuide;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  // ==========================================
  // CONFUSED / SIMILAR QUESTIONS SECTION
  // ==========================================
  getConfusedClusterQuestions(clusterId, sourceFilter = 'all') {
    const clusters = window.CONFUSED_CLUSTERS || [];
    const bank = this.getStaticQuestions();
    const byId = new Map(bank.map(q => [q.id, q]));

    let ids = [];
    if (clusterId === 'all') {
      const seen = new Set();
      clusters.forEach(c => {
        const list = sourceFilter === 'orig' ? c.origIds : (sourceFilter === 'related' ? c.relatedIds : [...c.origIds, ...c.relatedIds]);
        list.forEach(id => {
          if (!seen.has(id)) {
            seen.add(id);
            ids.push(id);
          }
        });
      });
    } else {
      const c = clusters.find(item => item.id === clusterId) || clusters[0];
      if (c) {
        ids = sourceFilter === 'orig' ? [...c.origIds] : (sourceFilter === 'related' ? [...c.relatedIds] : [...c.origIds, ...c.relatedIds]);
      }
    }

    let list = ids.map(id => byId.get(id)).filter(Boolean);
    list = this.enrichQuestionsWithTips(list);
    if (this.state.confused.shuffleOptions) {
      list = list.map(q => this.shuffleQuestionOptions(q));
    }
    return list;
  },

  selectConfusedCluster(clusterId) {
    this.state.confused.clusterId = clusterId;
    this.state.confused.currentIndex = 0;
    this.state.confused.currentResult = null;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderConfusedView();
  },

  setConfusedSourceFilter(sourceFilter) {
    this.state.confused.sourceFilter = sourceFilter;
    this.state.confused.currentIndex = 0;
    this.state.confused.currentResult = null;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderConfusedView();
  },

  setConfusedMode(mode) {
    this.state.confused.mode = mode;
    this.state.confused.currentIndex = 0;
    this.state.confused.currentResult = null;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderConfusedView();
  },

  toggleConfusedShuffle() {
    this.state.confused.shuffleOptions = !this.state.confused.shuffleOptions;
    this.state.confused.currentResult = null;
    if (window.AudioManager) window.AudioManager.playClick();
    this.showToast(this.state.confused.shuffleOptions ? 'Đã đảo vị trí A-B-C-D!' : 'Đã khôi phục vị trí gốc');
    this.renderConfusedView();
  },

  startExamFromConfused(onlyCurrentCluster = true) {
    const { clusterId, sourceFilter } = this.state.confused;
    const targetCluster = onlyCurrentCluster ? clusterId : 'all';
    const pool = this.getConfusedClusterQuestions(targetCluster, sourceFilter);
    if (!pool.length) {
      this.showToast('Không có câu hỏi nào trong cụm này');
      return;
    }
    const clusters = window.CONFUSED_CLUSTERS || [];
    const cObj = clusters.find(c => c.id === targetCluster);
    const title = targetCluster === 'all'
      ? `Thi cụm Câu dễ nhầm (Toàn bộ ${pool.length} câu • Đảo A-B-C-D)`
      : `Thi cụm: ${cObj ? cObj.title : targetCluster} (${pool.length} câu • Đảo A-B-C-D)`;
    this.generateAndStartExam({
      count: pool.length,
      mode: 'custom_pool',
      customPool: pool,
      timerMinutes: Math.max(15, Math.round(pool.length * 0.9)),
      title
    });
  },

  handleConfusedAnswer(selectedKey) {
    if (this.state.confused.currentResult) return;
    const q = this.state.confused.questions[this.state.confused.currentIndex];
    if (!q) return;
    if (window.AudioManager) window.AudioManager.playClick();
    const isCorrect = selectedKey === q.answer;
    this.state.confused.currentResult = {
      selectedAnswer: selectedKey,
      correctAnswer: q.answer,
      isCorrect
    };
    if (isCorrect && window.AudioManager) window.AudioManager.playCorrect();
    else if (!isCorrect && window.AudioManager) window.AudioManager.playIncorrect();
    this.renderConfusedView();
  },

  prevConfusedQuestion() {
    if (this.state.confused.currentIndex > 0) {
      this.state.confused.currentIndex--;
      this.state.confused.currentResult = null;
      if (window.AudioManager) window.AudioManager.playClick();
      this.renderConfusedView();
    }
  },

  nextConfusedQuestion() {
    if (this.state.confused.currentIndex < this.state.confused.questions.length - 1) {
      this.state.confused.currentIndex++;
      this.state.confused.currentResult = null;
      if (window.AudioManager) window.AudioManager.playClick();
      this.renderConfusedView();
    }
  },

  renderConfusedView() {
    const controlsEl = document.getElementById('confused-controls-bar');
    const tabsEl = document.getElementById('confused-cluster-tabs');
    const contentEl = document.getElementById('confused-content-container');
    if (!controlsEl || !tabsEl || !contentEl) return;

    const clusters = window.CONFUSED_CLUSTERS || [];
    const { clusterId, sourceFilter, mode, shuffleOptions, currentIndex, currentResult } = this.state.confused;
    const questions = this.getConfusedClusterQuestions(clusterId, sourceFilter);
    this.state.confused.questions = questions;

    const totalOrigAll = clusters.reduce((s, c) => s + c.origIds.length, 0);
    const totalRelAll = clusters.reduce((s, c) => s + c.relatedIds.length, 0);

    controlsEl.innerHTML = `
      <div class="study-quick-bar" style="margin-bottom: 0.75rem;">
        <div class="study-bar-row">
          <div class="study-pills-group">
            <span style="font-size: 0.76rem; font-weight: 700; color: var(--text-muted); margin-right: 0.2rem;">Nguồn câu:</span>
            <button type="button" class="study-pill ${sourceFilter === 'all' ? 'active' : ''}" onclick="App.setConfusedSourceFilter('all')">
              Tất cả (${totalOrigAll + totalRelAll} câu)
            </button>
            <button type="button" class="study-pill ${sourceFilter === 'orig' ? 'active' : ''}" onclick="App.setConfusedSourceFilter('orig')">
              📌 Chỉ 700 câu gốc (${totalOrigAll})
            </button>
            <button type="button" class="study-pill ${sourceFilter === 'related' ? 'active' : ''}" onclick="App.setConfusedSourceFilter('related')">
              🔗 Chỉ câu liên quan phần sau (${totalRelAll})
            </button>
          </div>
          <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary btn-sm" onclick="App.startExamFromConfused(true)">
              📝 Thi cụm đang chọn (${questions.length} câu • Đảo A-B-C-D)
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.startExamFromConfused(false)">
              🎯 Thi toàn bộ 14 cụm (${totalOrigAll + totalRelAll} câu)
            </button>
          </div>
        </div>
        <div class="study-bar-row" style="padding-top: 0.4rem; border-top: 1px dashed var(--border-subtle);">
          <div class="study-pills-group">
            <span style="font-size: 0.76rem; font-weight: 700; color: var(--text-muted); margin-right: 0.2rem;">Chế độ:</span>
            <button type="button" class="study-pill ${mode === 'list' ? 'active' : ''}" onclick="App.setConfusedMode('list')">
              📋 Xem đối chiếu cả cụm (${questions.length} câu)
            </button>
            <button type="button" class="study-pill ${mode === 'practice' ? 'active' : ''}" onclick="App.setConfusedMode('practice')">
              🎯 Luyện tập từng câu
            </button>
          </div>
          <button type="button" class="study-pill ${shuffleOptions ? 'active' : ''}" onclick="App.toggleConfusedShuffle()">
            🔀 ${shuffleOptions ? 'Đang đảo A-B-C-D' : 'Đảo vị trí A-B-C-D'}
          </button>
        </div>
      </div>
    `;

    tabsEl.innerHTML = `
      <button type="button" class="study-pill ${clusterId === 'all' ? 'active' : ''}" onclick="App.selectConfusedCluster('all')">
        📚 Tất cả 14 cụm (${totalOrigAll + totalRelAll})
      </button>
      ${clusters.map(c => `
        <button type="button" class="study-pill ${clusterId === c.id ? 'active' : ''}" onclick="App.selectConfusedCluster('${c.id}')">
          ${c.title.split('(')[0].trim()} (${c.origIds.length}${c.relatedIds.length ? `+${c.relatedIds.length}` : ''})
        </button>
      `).join('')}
    `;

    const activeCluster = clusters.find(c => c.id === clusterId);
    const tipBanner = activeCluster ? `
      <div class="box-mnemonic" style="margin-bottom: 0.9rem;">
        <div class="box-mnemonic-title">
          <span>🔀</span> ${activeCluster.title} — Quy tắc phân biệt để KHÔNG NHẦM
        </div>
        <div class="box-mnemonic-content">${this.formatRichText(activeCluster.compareTip)}</div>
      </div>
    ` : '';

    if (questions.length === 0) {
      contentEl.innerHTML = `${tipBanner}<div class="card-question"><div class="empty-box"><h4>Không có câu hỏi nào ở bộ lọc này</h4></div></div>`;
      return;
    }

    if (mode === 'practice') {
      const q = questions[currentIndex] || questions[0];
      const total = questions.length;
      const imagesHtml = (q.images && q.images.length > 0)
        ? `<div class="exhibit-wrap">${q.images.map(img => `<img src="${img}" alt="Exhibit" class="exhibit-img" onclick="App.openLightbox('${img}')"/>`).join('')}</div>`
        : '';
      const optionsHtml = Object.keys(q.options).map(optKey => {
        let rowClass = 'option-row';
        if (currentResult) {
          if (optKey === currentResult.correctAnswer) rowClass += ' active-correct';
          else if (optKey === currentResult.selectedAnswer && !currentResult.isCorrect) rowClass += ' active-incorrect';
        }
        return `
          <button type="button" class="${rowClass}" ${currentResult ? 'disabled' : ''} onclick="App.handleConfusedAnswer('${optKey}')">
            <div class="opt-badge">${optKey}</div>
            <div class="opt-text">${this.formatOptionText(q.options[optKey])}${this.renderOptionNoteBadge(q, optKey)}</div>
          </button>
        `;
      }).join('');

      contentEl.innerHTML = `
        ${tipBanner}
        <div class="card-question">
          <div class="question-header">
            <div class="header-tags">
              <span class="tag ${q.id <= 701 ? 'tag-blue' : 'tag-purple'}">${q.id <= 701 ? '📌 700 gốc' : '🔗 Câu liên quan'} • ${q.chapter} #${q.originalNum}</span>
              <span class="tag tag-blue">Câu ${currentIndex + 1} / ${total}</span>
            </div>
          </div>
          ${q.topic ? `<div class="question-topic">${q.topic}</div>` : ''}
          <div class="question-body">${q.question}</div>
          ${imagesHtml}
          <div class="options-stack">${optionsHtml}</div>
          ${currentResult ? this.renderKnowledgeBoxes({
            answer: currentResult.correctAnswer,
            explanation: q.explanation,
            tip: q.tip,
            lengthNote: q.lengthNote,
            isLongestCorrect: q.isLongestCorrect
          }) : ''}
          <div class="question-toolbar">
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.prevConfusedQuestion()" ${currentIndex === 0 ? 'disabled' : ''}>← Câu trước</button>
            <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">${currentIndex + 1} / ${total}</span>
            <button type="button" class="btn btn-primary btn-sm" onclick="App.nextConfusedQuestion()" ${currentIndex === total - 1 ? 'disabled' : ''}>Câu sau →</button>
          </div>
        </div>
      `;
      return;
    }

    // List comparison mode
    contentEl.innerHTML = `
      ${tipBanner}
      ${questions.map((q, idx) => {
        const itemImages = (q.images && q.images.length > 0)
          ? `<div class="exhibit-wrap">${q.images.map(img => `<img src="${img}" alt="Exhibit" class="exhibit-img" onclick="App.openLightbox('${img}')"/>`).join('')}</div>`
          : '';
        return `
          <div class="card-question" style="margin-bottom: 0.85rem;">
            <div class="question-header">
              <div class="header-tags">
                <span class="tag ${q.id <= 701 ? 'tag-blue' : 'tag-purple'}">${q.id <= 701 ? '📌 700 gốc' : '🔗 Liên quan'} • ${q.chapter} #${q.originalNum}</span>
                <span class="tag tag-blue">Câu ${idx + 1}/${questions.length}</span>
                ${this.renderPriorityTag(q)}
              </div>
              <button type="button" class="btn btn-secondary btn-sm" onclick="App.toggleBookmarkCurrentQuestion(${q.id})">
                ${q.isBookmarked ? 'Đã lưu' : 'Đánh dấu'}
              </button>
            </div>
            ${q.topic ? `<div class="question-topic">${q.topic}</div>` : ''}
            <div class="question-body">${q.question}</div>
            ${itemImages}
            <div class="options-stack">
              ${Object.keys(q.options).map(k => `
                <div class="option-row ${k === q.answer ? 'active-correct' : ''}" style="pointer-events: none;">
                  <div class="opt-badge">${k}</div>
                  <div class="opt-text">${this.formatOptionText(q.options[k])} ${k === q.answer ? '✔' : ''}${this.renderOptionNoteBadge(q, k)}</div>
                </div>
              `).join('')}
            </div>
            ${this.renderKnowledgeBoxes({
              answer: q.answer,
              explanation: q.explanation,
              tip: q.tip,
              lengthNote: q.lengthNote,
              isLongestCorrect: q.isLongestCorrect
            })}
          </div>
        `;
      }).join('')}
    `;
  },

  toggleMobileSidebar() {
    const sidebar = document.getElementById('study-sidebar');
    const btn = document.getElementById('study-sidebar-toggle-btn');
    if (!sidebar) return;
    const isOpen = sidebar.classList.toggle('open');
    if (btn) {
      btn.textContent = isOpen ? 'Thu gọn ▲' : 'Mở bộ lọc ▼';
    }
    if (window.AudioManager) window.AudioManager.playClick();
  },

  closeMobileSidebar() {
    const sidebar = document.getElementById('study-sidebar');
    const btn = document.getElementById('study-sidebar-toggle-btn');
    if (sidebar && sidebar.classList.contains('open')) {
      sidebar.classList.remove('open');
      if (btn) btn.textContent = 'Mở bộ lọc ▼';
    }
  },

  // Theme & Audio toggle
  applyTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const themeBtn = document.getElementById('btn-toggle-theme');
    if (themeBtn) {
      themeBtn.innerHTML = theme === 'dark'
        ? `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>`
        : `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>`;
    }
  },

  toggleTheme() {
    this.applyTheme(this.state.theme === 'dark' ? 'light' : 'dark');
  },

  toggleSound() {
    this.state.sound = !this.state.sound;
    if (window.AudioManager) window.AudioManager.enabled = this.state.sound;
    localStorage.setItem('sound', this.state.sound);
    this.updateSoundIcon();
    this.showToast(this.state.sound ? 'Âm thanh: BẬT' : 'Âm thanh: TẮT');
  },

  updateSoundIcon() {
    const soundBtn = document.getElementById('btn-toggle-sound');
    if (soundBtn) {
      soundBtn.innerHTML = this.state.sound
        ? `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" /></svg>`
        : `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-7.5l4.72-4.72a.75.75 0 011.28.531v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.506-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.395C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" /></svg>`;
    }
  },

  showToast(message) {
    const shelf = document.getElementById('toast-shelf');
    if (!shelf) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    shelf.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      setTimeout(() => toast.remove(), 200);
    }, 2400);
  },

  openLightbox(src) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    if (modal && img) {
      img.src = src;
      modal.classList.add('active');
    }
  },

  closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.classList.remove('active');
  },

  formatRichText(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  },

  renderKnowledgeBoxes({ answer, explanation, tip, lengthNote, isLongestCorrect, onlyTip = false }) {
    let html = '';
    if (lengthNote) {
      const noteClass = isLongestCorrect ? 'note-longest' : 'note-hard';
      html += `
        <div class="box-length-note ${noteClass}">
          ${this.formatRichText(lengthNote)}
        </div>
      `;
    }
    if (tip) {
      html += `
        <div class="box-mnemonic">
          <div class="box-mnemonic-title">
            <span>💡</span> Câu thần chú nhớ nhanh trong phòng thi ${answer ? `— Chọn ngay: <strong>${answer}</strong>` : ''}
          </div>
          <div class="box-mnemonic-content">${this.formatRichText(tip)}</div>
        </div>
      `;
    }
    if (!onlyTip && (explanation || answer)) {
      const expFormatted = this.formatRichText(explanation || 'Không có giải thích chi tiết.');
      html += `
        <div class="box-explanation">
          <div class="box-explanation-title">
            <span>🧠</span> Phương pháp suy luận & Loại trừ ${answer ? `— Đáp án đúng: <strong>${answer}</strong>` : ''}
          </div>
          <div class="box-explanation-content">${expFormatted}</div>
        </div>
      `;
    }
    return html;
  },

  // ==========================================
  // DASHBOARD VIEW
  // ==========================================
  renderDashboard() {
    const stats = this.state.stats;
    if (!stats) return;

    // Stat values
    document.getElementById('dash-total-q').textContent = stats.totalQuestions || 701;
    document.getElementById('dash-answered-q').textContent = `${stats.answeredCount || 0} (${stats.coveragePercent || 0}%)`;
    document.getElementById('dash-accuracy').textContent = `${stats.accuracyPercent || 0}%`;
    document.getElementById('dash-wrong-q').textContent = stats.wrongQuestionsCount || 0;
    document.getElementById('dash-bookmarks').textContent = stats.bookmarksCount || 0;
    document.getElementById('dash-exams-count').textContent = stats.examsCompleted || 0;

    // Render Chapters Bento Grid
    const chaptersContainer = document.getElementById('dash-chapters-grid');
    if (!chaptersContainer) return;

    chaptersContainer.innerHTML = this.state.chapters.map(c => {
      const hardCount = c.hardCount || (c.totalQuestions - (c.longestCount || 0));
      const longestCount = c.longestCount || 0;
      return `
        <div class="chapter-tile">
          <div class="tile-top">
            <h4 class="tile-title">${c.name}</h4>
            <span class="tag tag-blue">${c.totalQuestions} câu</span>
          </div>
          <div class="tile-stat-row">
            <span>Đã làm: <strong>${c.answered}/${c.totalQuestions}</strong></span>
            <span>Đúng: <strong>${c.correct}</strong> • Sai: <strong>${c.wrong}</strong></span>
          </div>
          <div class="progress-track">
            <div class="progress-thumb ${c.completionRate === 100 ? 'done' : ''}" style="width: ${c.completionRate}%"></div>
          </div>
          <div class="tile-stat-row" style="margin-bottom: 0.55rem;">
            <span class="tag tag-orange" style="font-size: 0.72rem;">🔥 Khó phân loại: ${hardCount} câu</span>
            <span class="tag tag-purple" style="font-size: 0.72rem;">📏 Đáp án dài: ${longestCount} câu</span>
          </div>
          <div class="tile-actions" style="flex-wrap: wrap; gap: 0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" data-action="study-chapter-hard" data-chapter="${c.name}" title="Ưu tiên học trước các câu khó phân loại">
              🔥 Học câu khó (${hardCount})
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="study-chapter-longest" data-chapter="${c.name}" title="Để học sau cùng: các câu có đáp án dài nhất là đúng">
              📏 Câu đáp án dài (${longestCount})
            </button>
          </div>
          <div class="tile-actions" style="margin-top: 0.4rem; gap: 0.4rem;">
            <button type="button" class="btn btn-secondary btn-sm" data-action="study-chapter" data-chapter="${c.name}" title="Học toàn bộ chương (tự xếp câu khó lên trước, câu đáp án dài xuống cuối)">
              ⚡ Học cả chương (${c.totalQuestions})
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="exam-chapter" data-chapter="${c.name}">
              Thi chương
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Recent exams history
    const historyContainer = document.getElementById('dash-exam-history');
    if (historyContainer) {
      if (!stats.recentExams || stats.recentExams.length === 0) {
        historyContainer.innerHTML = `
          <div class="empty-box">
            <div class="empty-icon-wrap">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h4>Chưa có bài thi thử nào</h4>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem;">Hãy kiểm tra năng lực với đề thi trộn 100 câu chuẩn kỳ thi.</p>
            <button class="btn btn-primary btn-sm" data-nav="exam-setup">Bắt đầu thi thử 100 câu</button>
          </div>
        `;
      } else {
        historyContainer.innerHTML = `
          <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem; text-align: left;">
              <thead>
                <tr style="border-bottom: 1px solid var(--border-subtle); color: var(--text-muted);">
                  <th style="padding: 0.5rem 0.75rem;">Thời gian</th>
                  <th style="padding: 0.5rem 0.75rem;">Tên bài thi</th>
                  <th style="padding: 0.5rem 0.75rem;">Kết quả</th>
                  <th style="padding: 0.5rem 0.75rem;">Điểm</th>
                  <th style="padding: 0.5rem 0.75rem;">Đánh giá</th>
                </tr>
              </thead>
              <tbody>
                ${stats.recentExams.map(ex => {
                  const dateStr = new Date(ex.timestamp).toLocaleDateString('vi-VN');
                  return `
                    <tr style="border-bottom: 1px solid var(--border-subtle);">
                      <td style="padding: 0.5rem 0.75rem; color: var(--text-muted);">${dateStr}</td>
                      <td style="padding: 0.5rem 0.75rem; font-weight: 600;">${ex.title}</td>
                      <td style="padding: 0.5rem 0.75rem;">${ex.correctCount}/${ex.total}</td>
                      <td style="padding: 0.5rem 0.75rem; font-weight: 700;">${ex.scorePercent}%</td>
                      <td style="padding: 0.5rem 0.75rem;">
                        <span class="tag ${ex.isPassed ? 'tag-green' : 'tag-red'}">
                          ${ex.isPassed ? 'ĐẠT' : 'CHƯA ĐẠT'}
                        </span>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `;
      }
    }
  },

  startStudyChapter(chapterName, priority = 'smart_order') {
    this.state.study.chapter = chapterName;
    this.state.study.topic = 'all';
    this.state.study.difficulty = 'all';
    this.state.study.priority = priority;
    this.navigate('study', { chapter: chapterName });
  },

  startChapterExam(chapterName) {
    this.generateAndStartExam({
      count: 50,
      mode: 'chapter',
      chapter: chapterName,
      title: `Thi thử chương ${chapterName}`
    });
  },

  // ==========================================
  // CHAPTER STUDY VIEW
  // ==========================================
  async loadChapterQuestions() {
    const { chapter, topic, difficulty, priority } = this.state.study;

    // Populate chapter dropdown
    const chapSelect = document.getElementById('study-chapter-select');
    if (chapSelect && (chapSelect.children.length <= 1 || chapSelect.value !== chapter)) {
      chapSelect.innerHTML = this.state.chapters.map(c => 
        `<option value="${c.name}" ${c.name === chapter ? 'selected' : ''}>${c.name} (${c.totalQuestions} câu)</option>`
      ).join('');
      chapSelect.value = chapter;
    }

    // Populate topics dropdown
    const currentChapData = this.state.chapters.find(c => c.name === chapter);
    const topicSelect = document.getElementById('study-topic-select');
    if (topicSelect && currentChapData) {
      topicSelect.innerHTML = `<option value="all">Tất cả chủ đề (${currentChapData.topics.length})</option>` +
        currentChapData.topics.map(t => `<option value="${t}" ${t === topic ? 'selected' : ''}>${t}</option>`).join('');
      topicSelect.value = topic || 'all';
    }

    const diffSelect = document.getElementById('study-diff-select');
    if (diffSelect) diffSelect.value = difficulty || 'all';

    const priSelect = document.getElementById('study-priority-select');
    if (priSelect) priSelect.value = priority || 'smart_order';

    const modeSelect = document.getElementById('study-mode-select');
    if (modeSelect) modeSelect.value = this.state.study.mode || 'practice';

    // Fetch questions from API or fallback to static question bank
    try {
      let questions = [];
      const res = await API.getQuestions({
        chapter,
        topic: (topic && topic !== 'all') ? topic : undefined,
        difficulty: (difficulty && difficulty !== 'all') ? difficulty : undefined,
        limit: 2000
      }).catch(() => null);

      if (res && res.questions && res.questions.length > 0) {
        questions = res.questions;
      } else {
        // Fallback filter from local QUESTION_BANK
        const allQ = this.getStaticQuestions();
        questions = allQ.filter(q => q.chapter.toLowerCase() === chapter.toLowerCase());
        if (topic && topic !== 'all') questions = questions.filter(q => q.topic === topic);
        if (difficulty && difficulty !== 'all') questions = questions.filter(q => q.difficulty === difficulty);
      }

      const enrichedAll = this.enrichQuestionsWithTips(questions);
      this.state.study.allChapterQuestions = enrichedAll;
      let filtered = this.applyPriorityFilterAndSort(enrichedAll, this.state.study.priority, this.state.study.docFilter);
      if (this.state.study.shuffleOptions) {
        filtered = filtered.map(q => this.shuffleQuestionOptions(q));
      }
      this.state.study.questions = filtered;
      this.state.study.currentIndex = 0;
      this.state.study.currentResult = null;
      this.state.study.isFlipped = false;

      this.renderStudyQuestion();
    } catch (err) {
      console.error('Error loading chapter questions:', err);
    }
  },

  setStudyPriority(priority) {
    this.state.study.priority = priority;
    const priSelect = document.getElementById('study-priority-select');
    if (priSelect) priSelect.value = priority;
    let filtered = this.applyPriorityFilterAndSort(
      this.state.study.allChapterQuestions || [],
      priority,
      this.state.study.docFilter
    );
    if (this.state.study.shuffleOptions) {
      filtered = filtered.map(q => this.shuffleQuestionOptions(q));
    }
    this.state.study.questions = filtered;
    this.state.study.currentIndex = 0;
    this.state.study.currentResult = null;
    this.state.study.isFlipped = false;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  setStudyDocFilter(docFilter) {
    this.state.study.docFilter = docFilter;
    let filtered = this.applyPriorityFilterAndSort(
      this.state.study.allChapterQuestions || [],
      this.state.study.priority,
      docFilter
    );
    if (this.state.study.shuffleOptions) {
      filtered = filtered.map(q => this.shuffleQuestionOptions(q));
    }
    this.state.study.questions = filtered;
    this.state.study.currentIndex = 0;
    this.state.study.currentResult = null;
    this.state.study.isFlipped = false;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  setStudyTopic(topicName) {
    this.state.study.topic = topicName || 'all';
    const topicSelect = document.getElementById('study-topic-select');
    if (topicSelect) topicSelect.value = this.state.study.topic;
    if (window.AudioManager) window.AudioManager.playClick();
    this.loadChapterQuestions();
  },

  toggleShuffleStudyOptions() {
    this.state.study.shuffleOptions = !this.state.study.shuffleOptions;
    let filtered = this.applyPriorityFilterAndSort(
      this.state.study.allChapterQuestions || [],
      this.state.study.priority,
      this.state.study.docFilter
    );
    if (this.state.study.shuffleOptions) {
      filtered = filtered.map(q => this.shuffleQuestionOptions(q));
      this.showToast('Đã ĐẢO LỘN vị trí đáp án A, B, C, D khi học!');
    } else {
      this.showToast('Đã khôi phục vị trí A, B, C, D gốc');
    }
    this.state.study.questions = filtered;
    this.state.study.currentResult = null;
    this.state.study.isFlipped = false;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  startExamFromCurrentStudy() {
    const { questions, chapter, priority } = this.state.study;
    if (!questions || questions.length === 0) {
      this.showToast('Không có câu hỏi nào trong phần đang ôn');
      return;
    }
    const priLabel = priority === 'hard'
      ? 'Khó phân loại'
      : (priority === 'longest' ? 'Đáp án dài là đúng' : 'Toàn bộ');
    this.generateAndStartExam({
      count: questions.length,
      mode: 'custom_pool',
      customPool: questions,
      chapter,
      timerMinutes: Math.max(20, Math.round(questions.length * 0.9)),
      title: `Thi kiểm tra phần vừa ôn: ${chapter} — ${priLabel} (${questions.length} câu • Đã đảo A-B-C-D)`
    });
  },

  setStudyMode(mode) {
    this.state.study.mode = mode;
    const modeSelect = document.getElementById('study-mode-select');
    if (modeSelect) modeSelect.value = mode;
    this.state.study.currentResult = null;
    this.state.study.isFlipped = false;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  jumpToStudyQuestion(idx) {
    this.state.study.currentIndex = idx;
    this.state.study.currentResult = null;
    this.state.study.isFlipped = false;
    this.closeMobileSidebar();
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  renderStudySidebarPalette() {
    const paletteEl = document.getElementById('study-sidebar-palette');
    const summaryEl = document.getElementById('study-palette-summary');
    const subEl = document.getElementById('mobile-sidebar-subtitle');
    if (!paletteEl) return;

    const { questions, currentIndex, chapter, priority } = this.state.study;
    if (summaryEl) summaryEl.textContent = `${questions.length} câu`;
    if (subEl) {
      const priText = priority === 'hard' ? 'Khó học trước' : (priority === 'longest' ? 'Dài là đúng' : 'Tất cả');
      subEl.textContent = `${chapter} • ${questions.length} câu • ${priText}`;
    }

    paletteEl.innerHTML = questions.map((q, idx) => {
      const isLong = q.isLongestCorrect || q.studyPriority === 'longest';
      const hideLen = this.state.study.hideLengthTags;
      let cls = `mini-pal-btn ${hideLen ? '' : (isLong ? 'is-longest' : 'is-hard')}`;
      if (idx === currentIndex) cls += ' active';
      else if (q.userHistory) {
        cls += q.userHistory.isCorrect ? ' done-ok' : ' done-err';
      }
      const labelTitle = hideLen
        ? `Câu ${idx + 1} (Gốc #${q.originalNum})`
        : `Câu ${idx + 1} (Gốc #${q.originalNum}) — ${isLong ? '📏 Đáp án dài là đúng (Học sau)' : '🔥 Khó phân loại (Học trước)'}`;
      return `<button type="button" class="${cls}" onclick="App.jumpToStudyQuestion(${idx})" title="${labelTitle}">${idx + 1}</button>`;
    }).join('');
  },

  renderStudyQuestion() {
    const { allChapterQuestions = [], questions, currentIndex, currentResult, mode, isFlipped, showTip, priority, docFilter = 'all', topic = 'all', chapter, shuffleOptions, hideLengthTags } = this.state.study;
    const container = document.getElementById('study-question-container');
    if (!container) return;

    this.renderStudySidebarPalette();

    const totalAll = allChapterQuestions.length;
    const hardCount = allChapterQuestions.filter(q => !q.isLongestCorrect && q.studyPriority !== 'longest').length;
    const longestCount = allChapterQuestions.filter(q => q.isLongestCorrect || q.studyPriority === 'longest').length;
    const notInQaCount = allChapterQuestions.filter(q => !q.inQaDoc).length;
    const inQaCount = allChapterQuestions.filter(q => Boolean(q.inQaDoc)).length;
    const diffAnsCount = allChapterQuestions.filter(q => Boolean(q.altDocDiff)).length;

    const chapterGuideHtml = this.renderChapterGuideCard(chapter, true);
    const countChapter = (name) => {
      const c = (this.state.chapters || []).find(ch => ch.name === name);
      return c ? c.totalQuestions : this.getStaticQuestions().filter(x => x.chapter === name).length;
    };

    const isSuppChapter = ['Phần bổ sung', 'Bổ sung sát đề gốc'].includes(chapter);
    let suppTopicPillsHtml = '';
    if (isSuppChapter) {
      const chapAll = this.getStaticQuestions().filter(x => x.chapter === chapter);
      const tMap = {};
      chapAll.forEach(x => {
        const t = x.topic || 'Khác';
        tMap[t] = (tMap[t] || 0) + 1;
      });
      const topicEntries = Object.entries(tMap).sort((a, b) => a[0].localeCompare(b[0], 'vi', { numeric: true }));
      suppTopicPillsHtml = `
        <div class="study-bar-row" style="padding-top: 0.45rem; border-top: 1px dashed var(--border-subtle);">
          <div class="study-pills-group" style="width: 100%;">
            <span style="font-size: 0.76rem; font-weight: 700; color: var(--text-muted); margin-right: 0.2rem;">📚 Chia theo Dạng câu (Học dần):</span>
            <button type="button" class="study-pill ${topic === 'all' ? 'active' : ''}" onclick="App.setStudyTopic('all')">
              Tất cả (${chapAll.length})
            </button>
            ${topicEntries.map(([tName, cnt]) => {
              const safeAttr = tName.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
              return `
                <button type="button" class="study-pill ${topic === tName ? 'active' : ''}" onclick="App.setStudyTopic('${safeAttr}')">
                  ${tName} (${cnt})
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    const quickBarHtml = `
      <div class="desktop-quick-bar-wrapper">
        ${chapterGuideHtml}
        <div class="study-quick-bar">
          <div class="study-bar-row">
            <div class="study-pills-group">
              <span style="font-size: 0.76rem; font-weight: 700; color: var(--text-muted); margin-right: 0.2rem;">Chọn phần ôn:</span>
              <button type="button" class="study-pill ${priority === 'smart_order' ? 'active' : ''}" onclick="App.setStudyPriority('smart_order')">
                ⚡ Tất cả (${totalAll} • Khó trước, Dài sau)
              </button>
              <button type="button" class="study-pill pill-hard ${priority === 'hard' ? 'active' : ''}" onclick="App.setStudyPriority('hard')">
                🔥 Học nhanh: Khó phân loại (${hardCount})
              </button>
              <button type="button" class="study-pill pill-longest ${priority === 'longest' ? 'active' : ''}" onclick="App.setStudyPriority('longest')">
                📏 Học sau: Đáp án dài là đúng (${longestCount})
              </button>
            </div>
            <button type="button" class="btn btn-primary btn-sm" onclick="App.startExamFromCurrentStudy()" title="Tạo bài thi kiểm tra ngay phần đang ôn với câu hỏi và đáp án A, B, C, D đảo vị trí ngẫu nhiên">
              📝 Thi thử phần đang ôn (${questions.length} câu • Đảo A-B-C-D)
            </button>
          </div>
          ${suppTopicPillsHtml}
          ${!isSuppChapter ? `
            <div class="study-bar-row" style="padding-top: 0.4rem; border-top: 1px dashed var(--border-subtle);">
              <div class="study-pills-group">
                <span style="font-size: 0.76rem; font-weight: 700; color: var(--text-muted); margin-right: 0.2rem;">Đối chiếu đề 1109:</span>
                <button type="button" class="study-pill ${docFilter === 'all' ? 'active' : ''}" onclick="App.setStudyDocFilter('all')">
                  Tất cả chương (${totalAll})
                </button>
                <button type="button" class="study-pill ${docFilter === 'not_in_qa' ? 'active' : ''}" onclick="App.setStudyDocFilter('not_in_qa')" title="Các câu có trong bộ đề cũ nhưng KHÔNG có trong file questions_answers.docx">
                  📌 Chỉ có ở bộ đề cũ (${notInQaCount})
                </button>
                <button type="button" class="study-pill ${docFilter === 'in_qa' ? 'active' : ''}" onclick="App.setStudyDocFilter('in_qa')" title="Các câu xuất hiện ở cả 2 bộ đề">
                  🔗 Trùng ở cả 2 đề (${inQaCount})
                </button>
                ${diffAnsCount > 0 ? `
                  <button type="button" class="study-pill pill-hard ${docFilter === 'diff_ans' ? 'active' : ''}" onclick="App.setStudyDocFilter('diff_ans')" title="Các câu có đáp án khác nhau giữa bộ đề cũ và questions_answers.docx">
                    ⚠️ Khác đáp án giữa 2 đề (${diffAnsCount})
                  </button>
                ` : ''}
              </div>
              <div style="display: flex; gap: 0.35rem; flex-wrap: wrap;">
                <button type="button" class="btn btn-secondary btn-sm" onclick="App.startStudyChapter('Bổ sung sát đề gốc', 'smart_order')" title="Các câu mới trong questions_answers.docx có nội dung gần nhất với chủ đề của bộ 701 câu gốc">
                  🎯 Sang Bổ sung sát đề gốc (${countChapter('Bổ sung sát đề gốc')} câu)
                </button>
                <button type="button" class="btn btn-secondary btn-sm" onclick="App.startStudyChapter('Phần bổ sung', 'smart_order')" title="Các câu mới còn lại trong questions_answers.docx chưa có ở bộ đề cũ">
                  ➕ Sang Phần bổ sung (${countChapter('Phần bổ sung')} câu)
                </button>
              </div>
            </div>
          ` : `
            <div class="study-bar-row" style="padding-top: 0.4rem; border-top: 1px dashed var(--border-subtle);">
              <span style="font-size: 0.76rem; color: var(--text-muted);">${chapter === 'Bổ sung sát đề gốc'
                ? '🎯 Câu mới (questions_answers.docx) có nội dung gần nhất với chủ đề của bộ 701 câu gốc — mỗi câu ghi rõ câu gốc giống nhất.'
                : '➕ Các câu mới còn lại trong questions_answers.docx, ít liên quan tới chủ đề bộ 701 câu gốc.'}</span>
              ${chapter === 'Bổ sung sát đề gốc' ? `
                <button type="button" class="btn btn-secondary btn-sm" onclick="App.startStudyChapter('Phần bổ sung', 'smart_order')">➕ Sang Phần bổ sung (${countChapter('Phần bổ sung')} câu)</button>
              ` : `
                <button type="button" class="btn btn-secondary btn-sm" onclick="App.startStudyChapter('Bổ sung sát đề gốc', 'smart_order')">🎯 Sang Bổ sung sát đề gốc (${countChapter('Bổ sung sát đề gốc')} câu)</button>
              `}
            </div>
          `}
          <div class="study-bar-row" style="padding-top: 0.4rem; border-top: 1px dashed var(--border-subtle);">
            <div class="study-pills-group">
              <span style="font-size: 0.76rem; font-weight: 700; color: var(--text-muted); margin-right: 0.2rem;">Cách học:</span>
              <button type="button" class="study-pill ${mode === 'practice' ? 'active' : ''}" onclick="App.setStudyMode('practice')">
                🎯 Luyện tập + Mẹo nhớ
              </button>
              <button type="button" class="study-pill ${mode === 'memorize' ? 'active' : ''}" onclick="App.setStudyMode('memorize')">
                📖 Học thuộc nhanh (Hiện sẵn Đáp án)
              </button>
              <button type="button" class="study-pill ${mode === 'list' ? 'active' : ''}" onclick="App.setStudyMode('list')">
                📋 Xem danh sách (${questions.length} câu)
              </button>
              <button type="button" class="study-pill ${mode === 'flashcard' ? 'active' : ''}" onclick="App.setStudyMode('flashcard')">
                🗂️ Flashcard
              </button>
            </div>
            <div style="display: flex; gap: 0.35rem; flex-wrap: wrap;">
              <button type="button" class="study-pill ${shuffleOptions ? 'active' : ''}" onclick="App.toggleShuffleStudyOptions()" title="Đảo vị trí đáp án A, B, C, D để không học vẹt vị trí">
                🔀 ${shuffleOptions ? 'Đang đảo A-B-C-D' : 'Đảo vị trí A-B-C-D'}
              </button>
              <button type="button" class="study-pill ${hideLengthTags ? 'active' : ''}" onclick="App.toggleHideLengthTags()" title="Ẩn các tag/gợi ý 'Đáp án dài là đúng — chọn luôn' để tự kiểm tra (Phím H). Sau khi trả lời sẽ hiện lại.">
                🙈 ${hideLengthTags ? 'Đang ẩn tag câu dài' : 'Ẩn tag câu dài'}
              </button>
              ${mode === 'practice' ? `
                <button type="button" class="btn btn-sm btn-tip" onclick="App.toggleStudyTip()">
                  💡 ${showTip ? 'Đang bật Mẹo (Phím M)' : 'Hiện Mẹo (Phím M)'}
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;

    const inlineGuideHtml = this.state.study.showChapterGuide ? `
      <div class="study-guide-modal-wrap" style="margin-bottom: 0.85rem;">
        ${chapterGuideHtml}
      </div>
    ` : '';

    if (!questions || questions.length === 0) {
      container.innerHTML = `
        ${quickBarHtml}
        <div class="card-question">
          <div class="empty-box">
            <h4>Không có câu hỏi nào trong nhóm này</h4>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Hãy chọn phần ôn khác hoặc đổi bộ lọc để tiếp tục học.</p>
          </div>
        </div>
      `;
      return;
    }

    // List mode: show all questions in current filtered priority group on one scrollable page
    if (mode === 'list') {
      container.innerHTML = `
        ${quickBarHtml}
        ${questions.map((item, idx) => {
          const itemImages = (item.images && item.images.length > 0)
            ? `<div class="exhibit-wrap">${item.images.map(img => `<img src="${img}" alt="Exhibit" class="exhibit-img" onclick="App.openLightbox('${img}')"/>`).join('')}</div>`
            : '';
          return `
            <div class="card-question" style="margin-bottom: 0.85rem;">
              <div class="question-header">
                <div class="header-tags">
                  <span class="tag tag-blue">${item.chapter}</span>
                  <span class="tag tag-blue">Câu ${idx + 1}/${questions.length} (Gốc #${item.originalNum})</span>
                  ${this.renderPriorityTag(item)}
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="App.toggleBookmarkCurrentQuestion(${item.id})">
                  ${item.isBookmarked ? 'Đã lưu' : 'Đánh dấu'}
                </button>
              </div>
              ${item.topic ? `<div class="question-topic">${item.topic}</div>` : ''}
              <div class="question-body">${item.question}</div>
              ${itemImages}
              <div class="options-stack">
                ${Object.keys(item.options).map(k => `
                  <div class="option-row ${k === item.answer ? 'active-correct' : ''}" style="pointer-events: none;">
                    <div class="opt-badge">${k}</div>
                    <div class="opt-text">${this.formatOptionText(item.options[k])} ${k === item.answer ? '✔' : ''}${this.renderOptionNoteBadge(item, k)}</div>
                  </div>
                `).join('')}
              </div>
              ${this.renderKnowledgeBoxes({
                answer: item.answer,
                explanation: item.explanation,
                tip: item.tip,
                lengthNote: item.lengthNote,
                isLongestCorrect: item.isLongestCorrect,
                onlyTip: false
              })}
            </div>
          `;
        }).join('')}
      `;
      return;
    }

    const q = questions[currentIndex];
    const total = questions.length;

    // Difficulty tag
    let diffTag = '<span class="tag tag-amber">Trung bình</span>';
    if (q.difficulty === 'Dễ') diffTag = '<span class="tag tag-green">Dễ</span>';
    if (q.difficulty === 'Khó') diffTag = '<span class="tag tag-red">Khó</span>';

    // Exhibit Images
    const imagesHtml = (q.images && q.images.length > 0)
      ? `<div class="exhibit-wrap">
          ${q.images.map(img => `<img src="${img}" alt="Exhibit" class="exhibit-img" onclick="App.openLightbox('${img}')" title="Click để phóng to ảnh"/>`).join('')}
         </div>`
      : '';

    // Options Stack
    const optionsHtml = Object.keys(q.options).map(optKey => {
      const optVal = q.options[optKey];
      let rowClass = 'option-row';

      if (currentResult) {
        if (optKey === currentResult.correctAnswer) {
          rowClass += ' active-correct';
        } else if (optKey === currentResult.selectedAnswer && !currentResult.isCorrect) {
          rowClass += ' active-incorrect';
        }
      } else if (mode === 'memorize' || (mode === 'flashcard' && isFlipped)) {
        if (optKey === q.answer) {
          rowClass += ' active-correct';
        }
      }

      const disabled = currentResult ? 'disabled' : '';
      const lenRevealed = !hideLengthTags || currentResult || (mode === 'flashcard' && isFlipped);
      const isLongestBadge = (lenRevealed && q.isLongestCorrect && optKey === q.answer && (currentResult || showTip || mode === 'memorize'))
        ? ` <span class="tag tag-purple" style="margin-left: 0.35rem; font-size: 0.7rem;">📏 Dài nhất (${String(optVal).trim().length} ký tự)</span>`
        : '';

      return `
        <button type="button" class="${rowClass}" ${disabled} onclick="App.handleStudyAnswer('${optKey}')">
          <div class="opt-badge">${optKey}</div>
          <div class="opt-text">${this.formatOptionText(optVal)}${isLongestBadge}${this.renderOptionNoteBadge(q, optKey)}</div>
        </button>
      `;
    }).join('');

    // Explanation, Length Strategy Note & Mnemonic Boxes
    let explanationHtml = '';
    const shouldShowFull = currentResult || mode === 'memorize' || (mode === 'flashcard' && isFlipped) || (mode === 'practice' && showTip);
    if (shouldShowFull) {
      const ansLetter = currentResult ? currentResult.correctAnswer : q.answer;
      const expText = (currentResult && currentResult.explanation) ? currentResult.explanation : q.explanation;
      const tipText = (currentResult && currentResult.tip) ? currentResult.tip : q.tip;
      explanationHtml = this.renderKnowledgeBoxes({
        answer: ansLetter,
        explanation: expText,
        tip: tipText,
        lengthNote: (!hideLengthTags || currentResult || (mode === 'flashcard' && isFlipped)) ? q.lengthNote : '',
        isLongestCorrect: q.isLongestCorrect,
        onlyTip: false
      });
    }

    let mobileTopicStripHtml = '';
    if (isSuppChapter && suppTopicPillsHtml) {
      const chapAll = this.getStaticQuestions().filter(x => x.chapter === chapter);
      const tMap = {};
      chapAll.forEach(x => {
        const t = x.topic || 'Khác';
        tMap[t] = (tMap[t] || 0) + 1;
      });
      const topicEntries = Object.entries(tMap).sort((a, b) => a[0].localeCompare(b[0], 'vi', { numeric: true }));
      mobileTopicStripHtml = `
        <div class="mobile-topic-strip">
          <button type="button" class="study-pill ${topic === 'all' ? 'active' : ''}" onclick="App.setStudyTopic('all')">Tất cả (${chapAll.length})</button>
          ${topicEntries.map(([tName, cnt]) => {
            const safeAttr = tName.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            const shortLabel = tName.split('—')[0].trim();
            return `<button type="button" class="study-pill ${topic === tName ? 'active' : ''}" onclick="App.setStudyTopic('${safeAttr}')" title="${tName}">${shortLabel} (${cnt})</button>`;
          }).join('')}
        </div>
      `;
    }

    container.innerHTML = `
      ${quickBarHtml}
      ${inlineGuideHtml}
      ${mobileTopicStripHtml}
      <div class="mobile-question-nav" id="mobile-question-nav">
        <button type="button" class="mq-nav-btn" onclick="App.prevStudyQuestion()" ${currentIndex === 0 ? 'disabled' : ''} aria-label="Câu trước">←</button>
        <button type="button" class="mq-nav-center" onclick="App.toggleMobileSidebar()" title="Mở bảng câu hỏi">
          <strong>Câu ${currentIndex + 1}</strong><span>/ ${total}</span>
        </button>
        <button type="button" class="mq-nav-btn mq-nav-next" onclick="App.nextStudyQuestion()" ${currentIndex === total - 1 ? 'disabled' : ''} aria-label="Câu sau">Câu sau →</button>
      </div>
      <div class="card-question" id="study-question-card">
        <div class="question-header">
          <div class="header-tags">
            <span class="tag tag-blue">${q.chapter}</span>
            <span class="tag tag-blue">Câu ${currentIndex + 1} / ${total}</span>
            <span class="tag tag-blue">Gốc #${q.originalNum}${q.qaDocNum ? ` • Đề 1109 #${q.qaDocNum}` : ''}</span>
            ${q.altDocDiff ? `<span class="tag tag-red" title="Câu này có đáp án khác nhau giữa bộ đề cũ và questions_answers.docx">⚠️ Khác đáp án ở Đề 1109</span>` : ''}
            ${q.nearOriginal ? `<span class="tag tag-green" title="Gần nhất với chủ đề gốc: ${q.nearOriginal.chapter} — ${q.nearOriginal.topic}. Câu gốc giống nhất: ${q.nearOriginal.nearestChapter} #${q.nearOriginal.nearestNum}">🎯 Sát ${q.nearOriginal.chapter} • giống câu gốc ${q.nearOriginal.nearestChapter} #${q.nearOriginal.nearestNum}</span>` : ''}
            ${!q.inQaDoc ? `<span class="tag tag-amber" title="Câu này có trong bộ đề cũ nhưng không có trong questions_answers.docx">📌 Chỉ có ở bộ đề cũ</span>` : ''}
            ${(!hideLengthTags || currentResult) ? this.renderPriorityTag(q, true) : ''}
            ${diffTag}
            ${q.wrongCount > 0 ? `<span class="tag tag-red">Sai ${q.wrongCount} lần</span>` : ''}
          </div>
          <div style="display: flex; gap: 0.4rem;">
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.toggleBookmarkCurrentQuestion(${q.id})">
              ${q.isBookmarked ? 'Đã lưu' : 'Đánh dấu'}
            </button>
          </div>
        </div>

        ${q.topic ? `<div class="question-topic">${q.topic}</div>` : ''}

        <div class="question-body">${q.question}</div>

        ${imagesHtml}

        <div class="options-stack">
          ${optionsHtml}
        </div>

        ${mode === 'flashcard' && !isFlipped ? `
          <div style="text-align: center; margin: 0.75rem 0;">
            <button type="button" class="btn btn-primary btn-sm" onclick="App.flipFlashcard()">
              Hiển thị đáp án & Mẹo suy luận (Space)
            </button>
          </div>
        ` : ''}

        ${explanationHtml}

        <div class="question-toolbar">
          <button type="button" class="btn btn-secondary btn-sm" onclick="App.prevStudyQuestion()" ${currentIndex === 0 ? 'disabled' : ''}>
            ← Câu trước
          </button>
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">
            Câu ${currentIndex + 1} / ${total}${hideLengthTags ? '' : ` (${q.isLongestCorrect ? '📏 Nhóm Đáp án dài là đúng — Học sau' : '🔥 Nhóm Khó phân loại — Học trước'})`}
          </span>
          <button type="button" class="btn btn-primary btn-sm" onclick="App.nextStudyQuestion()" ${currentIndex === total - 1 ? 'disabled' : ''}>
            Câu sau →
          </button>
        </div>
      </div>
    `;
  },

  toggleHideLengthTags() {
    this.state.study.hideLengthTags = !this.state.study.hideLengthTags;
    try { localStorage.setItem('hideLengthTags', String(this.state.study.hideLengthTags)); } catch (e) {}
    this.showToast(this.state.study.hideLengthTags
      ? 'Đã ẨN tag "Đáp án dài là đúng" — tự suy luận rồi chọn!'
      : 'Đã hiện lại tag câu dài');
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  toggleStudyTip() {
    this.state.study.showTip = !this.state.study.showTip;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  async handleStudyAnswer(selectedKey) {
    if (this.state.study.currentResult) return;
    const q = this.state.study.questions[this.state.study.currentIndex];
    if (window.AudioManager) window.AudioManager.playClick();

    const origSelected = (q.optionKeyMap && q.optionKeyMap[selectedKey]) ? q.optionKeyMap[selectedKey] : selectedKey;

    try {
      const apiRes = await API.recordAnswer(q.id, origSelected).catch(() => {
        // Fallback local check
        const isCorrect = selectedKey === q.answer;
        const localWrong = JSON.parse(localStorage.getItem('local_wrong') || '{}');
        const localHistory = JSON.parse(localStorage.getItem('local_history') || '{}');
        localHistory[q.id] = { lastAnswer: origSelected, isCorrect };
        localStorage.setItem('local_history', JSON.stringify(localHistory));
        if (!isCorrect) {
          localWrong[q.id] = (localWrong[q.id] || 0) + 1;
          localStorage.setItem('local_wrong', JSON.stringify(localWrong));
        }
        return {
          questionId: q.id,
          isCorrect
        };
      });

      const isCorrect = selectedKey === q.answer;
      const result = {
        ...apiRes,
        questionId: q.id,
        selectedAnswer: selectedKey,
        isCorrect,
        correctAnswer: q.answer,
        originalAnswer: q.originalAnswer || q.answer,
        explanation: q.explanation || apiRes.explanation,
        tip: q.tip || apiRes.tip
      };

      this.state.study.currentResult = result;
      q.userHistory = { lastAnswer: selectedKey, isCorrect };

      if (isCorrect) {
        if (window.AudioManager) window.AudioManager.playCorrect();
      } else {
        if (window.AudioManager) window.AudioManager.playIncorrect();
        q.wrongCount = (q.wrongCount || 0) + 1;
      }

      this.renderStudyQuestion();
      this.updateBadges();
    } catch (err) {
      console.error('Answer submission error:', err);
    }
  },

  flipFlashcard() {
    this.state.study.isFlipped = true;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderStudyQuestion();
  },

  prevStudyQuestion() {
    if (this.state.study.currentIndex > 0) {
      this.state.study.currentIndex--;
      this.state.study.currentResult = null;
      this.state.study.isFlipped = false;
      if (window.AudioManager) window.AudioManager.playClick();
      this.renderStudyQuestion();
      this.scrollToStudyQuestionTop();
    }
  },

  nextStudyQuestion() {
    if (this.state.study.currentIndex < this.state.study.questions.length - 1) {
      this.state.study.currentIndex++;
      this.state.study.currentResult = null;
      this.state.study.isFlipped = false;
      if (window.AudioManager) window.AudioManager.playClick();
      this.renderStudyQuestion();
      this.scrollToStudyQuestionTop();
    }
  },

  // On mobile: after switching question, bring the top nav + question start into view
  scrollToStudyQuestionTop() {
    if (window.innerWidth > 880) return;
    const nav = document.getElementById('mobile-question-nav');
    if (!nav) return;
    const header = document.querySelector('.app-header');
    const headerH = header ? header.offsetHeight : 0;
    const navTop = nav.getBoundingClientRect().top + window.scrollY - headerH - 6;
    if (window.scrollY > navTop) {
      window.scrollTo({ top: Math.max(0, navTop), behavior: 'smooth' });
    }
  },

  updateHeaderHeightVar() {
    const header = document.querySelector('.app-header');
    if (header) document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  },

  async toggleBookmarkCurrentQuestion(questionId) {
    try {
      const res = await API.toggleBookmark(questionId).catch(() => {
        const localBookmarks = JSON.parse(localStorage.getItem('local_bookmarks') || '{}');
        const newState = !localBookmarks[questionId];
        if (newState) localBookmarks[questionId] = true;
        else delete localBookmarks[questionId];
        localStorage.setItem('local_bookmarks', JSON.stringify(localBookmarks));
        return { questionId, isBookmarked: newState };
      });

      const q = this.state.study.questions.find(item => item.id === questionId);
      if (q) q.isBookmarked = res.isBookmarked;
      this.showToast(res.isBookmarked ? 'Đã thêm vào mục Đã lưu' : 'Đã bỏ lưu');
      this.renderStudyQuestion();
      this.updateBadges();
    } catch (err) {
      console.error('Bookmark error:', err);
    }
  },

  // ==========================================
  // EXAM SETUP & MOCK EXAM VIEW
  // ==========================================
  renderExamSetup() {
    const minutesSelect = document.getElementById('exam-minutes-select');
    if (minutesSelect) minutesSelect.value = "90";
    this.updateExamRatioPreview();
  },

  onExamRatioPresetChange() {
    const src = document.getElementById('exam-source-select')?.value || 'core_only';
    const slider = document.getElementById('exam-core-ratio-slider');
    if (!slider) return;
    if (src === 'core_only') slider.value = 100;
    else if (src === 'ratio_70_30') slider.value = 70;
    else if (src === 'ratio_50_50') slider.value = 50;
    else if (src === 'ratio_natural') slider.value = 48;
    else if (src === 'ext_only') slider.value = 0;
    this.updateExamRatioPreview();
  },

  onExamSliderChange() {
    const srcSelect = document.getElementById('exam-source-select');
    const slider = document.getElementById('exam-core-ratio-slider');
    if (srcSelect && slider) {
      const val = Number(slider.value);
      if (val === 100) srcSelect.value = 'core_only';
      else if (val === 70) srcSelect.value = 'ratio_70_30';
      else if (val === 50) srcSelect.value = 'ratio_50_50';
      else if (val === 0) srcSelect.value = 'ext_only';
      else srcSelect.value = 'custom';
    }
    this.updateExamRatioPreview();
  },

  updateExamRatioPreview() {
    const count = Number(document.getElementById('exam-count-select')?.value) || 100;
    const slider = document.getElementById('exam-core-ratio-slider');
    const corePct = slider ? Number(slider.value) : 100;
    const extPct = 100 - corePct;

    const corePctEl = document.getElementById('exam-core-pct-label');
    const extPctEl = document.getElementById('exam-ext-pct-label');
    const previewEl = document.getElementById('exam-ratio-preview');

    if (corePctEl) corePctEl.textContent = `${corePct}%`;
    if (extPctEl) extPctEl.textContent = `${extPct}%`;
    if (previewEl) {
      const coreCount = Math.min(701, Math.round((count * corePct) / 100));
      const extCount = Math.min(750, count - coreCount);
      previewEl.textContent = `Đề ${count} câu = ${coreCount} câu nền (trong 701 gốc) + ${extCount} câu ngoài (trong 750 bổ sung)`;
    }
  },

  async startExamFromForm() {
    const count = Number(document.getElementById('exam-count-select').value) || 100;
    const mode = document.getElementById('exam-mode-select').value || 'balanced';
    const minutes = Number(document.getElementById('exam-minutes-select').value) || 90;
    const sourceSelect = document.getElementById('exam-source-select')?.value || 'core_only';
    const coreRatio = Number(document.getElementById('exam-core-ratio-slider')?.value ?? 100);
    const sourceMode = sourceSelect === 'core_only' ? 'core_only' : (sourceSelect === 'ext_only' ? 'ext_only' : 'mixed');

    const ratioTag = coreRatio === 100
      ? 'Chỉ 700 câu nền'
      : (coreRatio === 0 ? 'Chỉ 750 câu ngoài' : `${coreRatio}% Nền / ${100 - coreRatio}% Ngoài`);

    let title = `Đề thi ${count} câu (${ratioTag} • ${mode === 'balanced' ? 'Cân đối chương' : 'Ngẫu nhiên'})`;
    if (mode === 'wrong') title = `Đề thi các câu hay sai (${count} câu • ${ratioTag})`;
    if (mode === 'hard') title = `Đề thi câu Khó phân loại (${count} câu • ${ratioTag})`;
    if (mode === 'longest') title = `Đề thi câu Đáp án dài là đúng (${count} câu • ${ratioTag})`;

    await this.generateAndStartExam({ count, mode, sourceMode, coreRatio, timerMinutes: minutes, title });
  },

  async generateAndStartExam({ count = 100, mode = 'balanced', chapter = null, sourceMode = 'core_only', coreRatio = 100, customPool = null, timerMinutes = 90, title = 'Đề thi 100 câu' }) {
    try {
      this.showToast('Đang tạo đề thi & đảo vị trí A-B-C-D...');
      let examData = null;

      if (mode !== 'custom_pool') {
        examData = await API.generateExam({ count, mode, chapter, sourceMode, coreRatio }).catch(() => null);
      }

      if (!examData || !examData.questions || examData.questions.length === 0) {
        // Local exam generation
        const allQ = this.getStaticQuestions();
        const shuffleArr = (arr) => [...arr].sort(() => Math.random() - 0.5);
        const pickLocalByMode = (sourceList, targetCount) => {
          if (targetCount <= 0 || sourceList.length === 0) return [];
          const actualCount = Math.min(targetCount, sourceList.length);
          if (mode === 'hard') {
            return shuffleArr(sourceList.filter(q => !q.isLongestCorrect && q.studyPriority !== 'longest')).slice(0, actualCount);
          }
          if (mode === 'longest') {
            return shuffleArr(sourceList.filter(q => q.isLongestCorrect || q.studyPriority === 'longest')).slice(0, actualCount);
          }
          if (mode === 'wrong') {
            const localWrong = JSON.parse(localStorage.getItem('local_wrong') || '{}');
            return shuffleArr(sourceList.filter(q => (localWrong[q.id] || 0) > 0)).slice(0, actualCount);
          }
          if (mode === 'balanced') {
            const byKey = {};
            sourceList.forEach(q => {
              const key = q.chapter + (q.id > 701 && q.topic ? `::${q.topic}` : '');
              if (!byKey[key]) byKey[key] = [];
              byKey[key].push(q);
            });
            const selected = [];
            for (const key in byKey) {
              const list = shuffleArr(byKey[key]);
              const quota = Math.max(1, Math.round((list.length / sourceList.length) * actualCount));
              selected.push(...list.slice(0, quota));
            }
            let res = shuffleArr(selected);
            if (res.length > actualCount) res = res.slice(0, actualCount);
            else if (res.length < actualCount) {
              const used = new Set(res.map(q => q.id));
              res.push(...shuffleArr(sourceList.filter(q => !used.has(q.id))).slice(0, actualCount - res.length));
            }
            return res;
          }
          return shuffleArr(sourceList).slice(0, actualCount);
        };

        let pool = [];
        if (mode === 'custom_pool' && Array.isArray(customPool)) {
          pool = shuffleArr(customPool).slice(0, count);
        } else if (mode === 'chapter' && chapter) {
          pool = shuffleArr(allQ.filter(q => q.chapter.toLowerCase() === chapter.toLowerCase())).slice(0, count);
        } else {
          const coreList = allQ.filter(q => q.id <= 701);
          const extList = allQ.filter(q => q.id > 701);
          let pct = Number.isFinite(Number(coreRatio)) ? Math.min(100, Math.max(0, Number(coreRatio))) : 100;
          if (sourceMode === 'core_only') pct = 100;
          else if (sourceMode === 'ext_only') pct = 0;

          const desiredCore = Math.round((count * pct) / 100);
          const desiredExt = count - desiredCore;
          const pickedCore = pickLocalByMode(coreList, desiredCore);
          const pickedExt = pickLocalByMode(extList, desiredExt);
          pool = shuffleArr([...pickedCore, ...pickedExt]);

          if (pool.length < count) {
            const usedIds = new Set(pool.map(q => q.id));
            const fallbackPool = pct === 100 ? coreList : (pct === 0 ? extList : allQ);
            pool = shuffleArr([...pool, ...pickLocalByMode(fallbackPool.filter(q => !usedIds.has(q.id)), count - pool.length)]);
          }
        }
        examData = {
          examId: 'exam_' + Date.now(),
          questions: pool.map((q, idx) => ({ ...q, examIndex: idx + 1 }))
        };
      }

      // Enrich and SHUFFLE OPTIONS A, B, C, D for every exam question so the user doesn't rely on option position memory
      const shuffledExamQuestions = this.enrichQuestionsWithTips(examData.questions).map((q, idx) => ({
        ...this.shuffleQuestionOptions(q),
        examIndex: idx + 1
      }));

      this.state.exam = {
        active: true,
        examId: examData.examId,
        title: title || `Đề thi ${shuffledExamQuestions.length} câu`,
        questions: shuffledExamQuestions,
        currentIndex: 0,
        userAnswers: {},
        flagged: {},
        timerSeconds: timerMinutes * 60,
        initialTimerSeconds: timerMinutes * 60,
        timerInterval: null,
        lastResult: null
      };

      this.startExamTimer();
      this.navigate('exam');
      this.showToast(`Đã tạo đề ${shuffledExamQuestions.length} câu (Đã đảo vị trí đáp án A-B-C-D)!`);
    } catch (err) {
      console.error('Exam generation failed:', err);
    }
  },

  startExamTimer() {
    this.clearExamTimer();
    const updateTimerDisplay = () => {
      const el = document.getElementById('exam-timer-display');
      if (!el) return;

      if (this.state.exam.timerSeconds <= 0) {
        this.clearExamTimer();
        alert('Hết giờ làm bài! Hệ thống tự động nộp bài.');
        this.submitCurrentExam();
        return;
      }

      this.state.exam.timerSeconds--;
      const hrs = Math.floor(this.state.exam.timerSeconds / 3600);
      const mins = Math.floor((this.state.exam.timerSeconds % 3600) / 60);
      const secs = this.state.exam.timerSeconds % 60;

      let timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      if (hrs > 0) timeStr = `${hrs}:${timeStr}`;

      el.textContent = timeStr;
      if (this.state.exam.timerSeconds < 300) {
        el.classList.add('clock-warning');
      } else {
        el.classList.remove('clock-warning');
      }
    };

    updateTimerDisplay();
    this.state.exam.timerInterval = setInterval(updateTimerDisplay, 1000);
  },

  clearExamTimer() {
    if (this.state.exam.timerInterval) {
      clearInterval(this.state.exam.timerInterval);
      this.state.exam.timerInterval = null;
    }
  },

  renderExamQuestion() {
    const { questions, currentIndex, userAnswers, flagged, title } = this.state.exam;
    if (!questions || questions.length === 0) return;

    document.getElementById('exam-title-display').textContent = title;
    const q = questions[currentIndex];
    const total = questions.length;

    this.renderExamPalette();

    const container = document.getElementById('exam-question-container');
    if (!container) return;

    const imagesHtml = (q.images && q.images.length > 0)
      ? `<div class="exhibit-wrap">
          ${q.images.map(img => `<img src="${img}" alt="Exhibit" class="exhibit-img" onclick="App.openLightbox('${img}')"/>`).join('')}
         </div>`
      : '';

    const selectedAns = userAnswers[q.id];
    const optionsHtml = Object.keys(q.options).map(optKey => {
      const isSelected = selectedAns === optKey;
      return `
        <button type="button" class="option-row ${isSelected ? 'is-selected' : ''}" onclick="App.selectExamAnswer('${optKey}')">
          <div class="opt-badge">${optKey}</div>
          <div class="opt-text">${this.formatOptionText(q.options[optKey])}</div>
        </button>
      `;
    }).join('');

    const isFlagged = Boolean(flagged[q.id]);

    container.innerHTML = `
      <div class="card-question">
        <div class="question-header">
          <div class="header-tags">
            <span class="tag tag-blue">${q.chapter}</span>
            <span class="tag tag-blue">Câu ${currentIndex + 1} / ${total}</span>
            <span class="tag tag-blue">Gốc #${q.originalNum}</span>
            <span class="tag tag-purple" title="Các đáp án A, B, C, D đã được đảo vị trí ngẫu nhiên như thi thật">🔀 Đã đảo vị trí A-B-C-D</span>
            <span class="tag tag-amber">${q.difficulty}</span>
          </div>
          <div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.toggleFlagCurrentExamQuestion()">
              ${isFlagged ? 'Bỏ cờ' : 'Đặt cờ'}
            </button>
          </div>
        </div>

        ${q.topic ? `<div class="question-topic">${q.topic}</div>` : ''}

        <div class="question-body">${q.question}</div>

        ${imagesHtml}

        <div class="options-stack">
          ${optionsHtml}
        </div>

        <div class="question-toolbar">
          <button type="button" class="btn btn-secondary btn-sm" onclick="App.prevExamQuestion()" ${currentIndex === 0 ? 'disabled' : ''}>
            ← Câu trước
          </button>
          <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">
            ${currentIndex + 1} / ${total}
          </span>
          <button type="button" class="btn btn-primary btn-sm" onclick="App.nextExamQuestion()" ${currentIndex === total - 1 ? 'disabled' : ''}>
            Câu sau →
          </button>
        </div>
      </div>
    `;
  },

  renderExamPalette() {
    const { questions, currentIndex, userAnswers, flagged } = this.state.exam;
    const grid = document.getElementById('exam-palette-grid');
    if (!grid) return;

    grid.innerHTML = questions.map((q, idx) => {
      const isAnswered = Boolean(userAnswers[q.id]);
      const isCurrent = idx === currentIndex;
      const isFlagged = Boolean(flagged[q.id]);

      let classes = 'btn-palette';
      if (isCurrent) classes += ' is-current';
      if (isAnswered) classes += ' is-filled';
      if (isFlagged) classes += ' is-flagged';

      return `
        <button type="button" class="${classes}" onclick="App.jumpToExamQuestion(${idx})">
          ${idx + 1}
        </button>
      `;
    }).join('');

    const answeredCount = Object.keys(userAnswers).length;
    const answeredEl = document.getElementById('exam-answered-count');
    if (answeredEl) answeredEl.textContent = `${answeredCount} / ${questions.length}`;
  },

  selectExamAnswer(optKey) {
    const q = this.state.exam.questions[this.state.exam.currentIndex];
    this.state.exam.userAnswers[q.id] = optKey;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderExamQuestion();
  },

  toggleFlagCurrentExamQuestion() {
    const q = this.state.exam.questions[this.state.exam.currentIndex];
    this.state.exam.flagged[q.id] = !this.state.exam.flagged[q.id];
    this.renderExamQuestion();
  },

  jumpToExamQuestion(idx) {
    this.state.exam.currentIndex = idx;
    if (window.AudioManager) window.AudioManager.playClick();
    this.renderExamQuestion();
  },

  prevExamQuestion() {
    if (this.state.exam.currentIndex > 0) {
      this.state.exam.currentIndex--;
      if (window.AudioManager) window.AudioManager.playClick();
      this.renderExamQuestion();
    }
  },

  nextExamQuestion() {
    if (this.state.exam.currentIndex < this.state.exam.questions.length - 1) {
      this.state.exam.currentIndex++;
      if (window.AudioManager) window.AudioManager.playClick();
      this.renderExamQuestion();
    }
  },

  confirmSubmitExam() {
    const { questions, userAnswers } = this.state.exam;
    const answeredCount = Object.keys(userAnswers).length;
    const unansweredCount = questions.length - answeredCount;

    let msg = `Bạn đã trả lời ${answeredCount}/${questions.length} câu hỏi.`;
    if (unansweredCount > 0) {
      msg += `\nCòn ${unansweredCount} câu chưa làm. Bạn có chắc muốn nộp bài?`;
    }

    if (confirm(msg)) {
      this.submitCurrentExam();
    }
  },

  async submitCurrentExam() {
    this.clearExamTimer();
    const { examId, userAnswers, title, initialTimerSeconds, timerSeconds, questions } = this.state.exam;
    const timeSpent = Math.max(0, initialTimerSeconds - timerSeconds);

    try {
      this.showToast('Đang chấm điểm...');

      // Map shuffled answers back to original option letters for backend persistence
      const mappedBackendAnswers = {};
      questions.forEach(q => {
        const selectedShuffled = (userAnswers[q.id] || '').trim().toUpperCase();
        if (!selectedShuffled) {
          mappedBackendAnswers[q.id] = '';
        } else {
          mappedBackendAnswers[q.id] = (q.optionKeyMap && q.optionKeyMap[selectedShuffled])
            ? q.optionKeyMap[selectedShuffled]
            : selectedShuffled;
        }
      });

      await API.submitExam({
        examId,
        timeSpentSeconds: timeSpent,
        userAnswers: mappedBackendAnswers,
        title
      }).catch(() => null);

      // Build detailed review using the exact shuffled options A, B, C, D shown during the exam
      const localWrong = JSON.parse(localStorage.getItem('local_wrong') || '{}');
      const localHistory = JSON.parse(localStorage.getItem('local_history') || '{}');

      const details = questions.map(q => {
        const selected = (userAnswers[q.id] || '').trim().toUpperCase();
        const isUnanswered = !selected;
        const isCorrect = !isUnanswered && selected === q.answer.trim().toUpperCase();

        if (!isUnanswered) {
          localHistory[q.id] = { lastAnswer: selected, isCorrect };
          if (!isCorrect) {
            localWrong[q.id] = (localWrong[q.id] || 0) + 1;
          }
        }

        return {
          ...q,
          selectedAnswer: selected,
          correctAnswer: q.answer,
          originalAnswer: q.originalAnswer || q.answer,
          isCorrect,
          isUnanswered
        };
      });

      localStorage.setItem('local_history', JSON.stringify(localHistory));
      localStorage.setItem('local_wrong', JSON.stringify(localWrong));

      const correctCount = details.filter(d => d.isCorrect).length;
      const unansweredCount = details.filter(d => d.isUnanswered).length;
      const total = details.length;
      const incorrectCount = total - correctCount - unansweredCount;
      const scorePercent = total ? Math.round((correctCount / total) * 100) : 0;

      const result = {
        examId,
        title,
        timestamp: new Date().toISOString(),
        timeSpentSeconds: timeSpent,
        total,
        correctCount,
        incorrectCount,
        unansweredCount,
        scorePercent,
        isPassed: scorePercent >= 70,
        details
      };

      const localExams = JSON.parse(localStorage.getItem('local_exams') || '[]');
      localExams.unshift({
        examId,
        title,
        timestamp: result.timestamp,
        total,
        correctCount,
        scorePercent,
        isPassed: result.isPassed
      });
      localStorage.setItem('local_exams', JSON.stringify(localExams.slice(0, 20)));

      this.state.exam.active = false;
      this.state.exam.lastResult = result;
      this.navigate('exam-result');
      await this.refreshGlobalData();
    } catch (err) {
      console.error('Submit exam failed:', err);
    }
  },

  // ==========================================
  // EXAM RESULT VIEW
  // ==========================================
  renderExamResult() {
    const res = this.state.exam.lastResult;
    if (!res) {
      this.navigate('dashboard');
      return;
    }

    const mins = Math.floor(res.timeSpentSeconds / 60);
    const secs = res.timeSpentSeconds % 60;

    const badgeEl = document.getElementById('res-badge');
    if (badgeEl) {
      badgeEl.className = `tag ${res.isPassed ? 'tag-green' : 'tag-red'}`;
      badgeEl.textContent = res.isPassed ? 'ĐẠT KẾT QUẢ' : 'CHƯA ĐẠT';
    }

    const scoreEl = document.getElementById('res-score');
    if (scoreEl) {
      scoreEl.innerHTML = `${res.correctCount} <span>/ ${res.total} (${res.scorePercent}%)</span>`;
    }

    const msgEl = document.getElementById('res-message');
    if (msgEl) {
      msgEl.textContent = res.isPassed
        ? 'Xuất sắc! Bạn đã đạt yêu cầu chuẩn của kỳ thi chuyên sâu.'
        : 'Bạn chưa đạt điểm sàn 70%. Hãy xem lại các câu sai để rút kinh nghiệm.';
    }

    document.getElementById('res-correct-count').textContent = res.correctCount;
    document.getElementById('res-wrong-count').textContent = res.incorrectCount;
    document.getElementById('res-unanswered-count').textContent = res.unansweredCount;
    document.getElementById('res-time-spent').textContent = `${mins}p ${secs}s`;

    this.renderResultReview('all');
  },

  renderResultReview(filterMode) {
    const res = this.state.exam.lastResult;
    if (!res) return;

    const container = document.getElementById('result-review-list');
    if (!container) return;

    let list = this.enrichQuestionsWithTips(res.details);
    if (filterMode === 'wrong') {
      list = list.filter(d => !d.isCorrect);
    } else if (filterMode === 'correct') {
      list = list.filter(d => d.isCorrect);
    }

    document.querySelectorAll('.result-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filterMode);
    });

    if (list.length === 0) {
      container.innerHTML = `<div class="card-question"><div class="empty-box"><h4>Không có câu hỏi nào</h4></div></div>`;
      return;
    }

    container.innerHTML = list.map(d => {
      const isCorrect = d.isCorrect;
      const isUnanswered = d.isUnanswered;

      let statusTag = '<span class="tag tag-green">Đúng</span>';
      if (isUnanswered) statusTag = '<span class="tag tag-amber">Chưa làm</span>';
      else if (!isCorrect) statusTag = '<span class="tag tag-red">Sai</span>';

      const imagesHtml = (d.images && d.images.length > 0)
        ? `<div class="exhibit-wrap">
            ${d.images.map(img => `<img src="${img}" alt="Exhibit" class="exhibit-img" onclick="App.openLightbox('${img}')"/>`).join('')}
           </div>`
        : '';

      const optionsHtml = Object.keys(d.options).map(optKey => {
        let optClass = 'option-row';
        if (optKey === d.correctAnswer) optClass += ' active-correct';
        if (optKey === d.selectedAnswer && !d.isCorrect) optClass += ' active-incorrect';

        return `
          <div class="${optClass}" style="pointer-events: none;">
            <div class="opt-badge">${optKey}</div>
            <div class="opt-text">${d.options[optKey]} ${optKey === d.correctAnswer ? '✔' : ''}${this.renderOptionNoteBadge(d, optKey)}</div>
          </div>
        `;
      }).join('');

      return `
        <div class="card-question" style="margin-bottom: 0.85rem; border-left: 3px solid ${isCorrect ? 'var(--color-success)' : 'var(--color-error)'};">
          <div class="question-header">
            <div class="header-tags">
              <span class="tag tag-blue">${d.chapter}</span>
              ${statusTag}
              ${this.renderPriorityTag(d)}
              <span class="tag tag-amber">${d.difficulty}</span>
            </div>
            <span style="font-size: 0.775rem; color: var(--text-muted);">
              Bạn chọn: <strong>${d.selectedAnswer || 'Bỏ qua'}</strong> | Đúng: <strong>${d.correctAnswer}</strong> ${d.originalAnswer && d.originalAnswer !== d.correctAnswer ? `(Vị trí gốc: ${d.originalAnswer})` : ''}
            </span>
          </div>

          ${d.topic ? `<div class="question-topic">${d.topic}</div>` : ''}

          <div class="question-body">${d.question}</div>

          ${imagesHtml}

          <div class="options-stack">
            ${optionsHtml}
          </div>

          ${this.renderKnowledgeBoxes({
            answer: d.correctAnswer,
            explanation: d.explanation,
            tip: d.tip,
            lengthNote: d.lengthNote,
            isLongestCorrect: d.isLongestCorrect
          })}
        </div>
      `;
    }).join('');
  },

  // ==========================================
  // WRONG QUESTIONS BANK VIEW
  // ==========================================
  async loadWrongQuestions() {
    try {
      const chapter = this.state.wrongBank.chapter;
      let questions = [];

      const res = await API.getWrongQuestions({
        chapter: chapter === 'all' ? undefined : chapter,
        limit: 100
      }).catch(() => null);

      if (res && res.questions) {
        questions = res.questions;
      } else {
        const localWrong = JSON.parse(localStorage.getItem('local_wrong') || '{}');
        const allQ = this.getStaticQuestions();
        const wrongIds = new Set(Object.keys(localWrong).map(Number));
        questions = allQ.filter(q => wrongIds.has(q.id)).map(q => ({
          ...q,
          wrongCount: localWrong[q.id] || 1
        }));
      }

      this.state.wrongBank.questions = this.applyPriorityFilterAndSort(
        questions,
        this.state.wrongBank.priority || 'smart_order'
      );
      this.renderWrongQuestionsList();
    } catch (err) {
      console.error('Error loading wrong questions:', err);
    }
  },

  renderWrongQuestionsList() {
    const container = document.getElementById('wrong-questions-list');
    if (!container) return;

    const list = this.state.wrongBank.questions;
    document.getElementById('wrong-count-header').textContent = `${list.length} câu`;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card-question">
          <div class="empty-box">
            <h4>Không có câu hỏi hay sai nào</h4>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Bạn chưa trả lời sai câu nào hoặc đã hoàn thành ôn tập tất cả các câu sai.</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(q => {
      return `
        <div class="card-question" style="margin-bottom: 0.85rem;">
          <div class="question-header">
            <div class="header-tags">
              <span class="tag tag-red">Sai ${q.wrongCount || 1} lần</span>
              <span class="tag tag-blue">${q.chapter}</span>
              ${this.renderPriorityTag(q)}
              <span class="tag tag-amber">${q.difficulty}</span>
              <span class="tag tag-blue">Gốc #${q.originalNum}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.masterWrongQuestion(${q.id})">
              Đã thuộc
            </button>
          </div>

          <div class="question-body">${q.question}</div>

          <div class="options-stack">
            ${Object.keys(q.options).map(k => `
              <div class="option-row ${k === q.answer ? 'active-correct' : ''}" style="pointer-events: none;">
                <div class="opt-badge">${k}</div>
                <div class="opt-text">${this.formatOptionText(q.options[k])} ${k === q.answer ? '✔' : ''}</div>
              </div>
            `).join('')}
          </div>

          ${this.renderKnowledgeBoxes({
            answer: q.answer,
            explanation: q.explanation,
            tip: q.tip,
            lengthNote: q.lengthNote,
            isLongestCorrect: q.isLongestCorrect
          })}
        </div>
      `;
    }).join('');
  },

  async masterWrongQuestion(questionId) {
    try {
      await API.removeWrongQuestion(questionId).catch(() => {
        const localWrong = JSON.parse(localStorage.getItem('local_wrong') || '{}');
        delete localWrong[questionId];
        localStorage.setItem('local_wrong', JSON.stringify(localWrong));
      });
      this.showToast('Đã đánh dấu đã thuộc');
      await this.refreshGlobalData();
      await this.loadWrongQuestions();
    } catch (err) {
      console.error('Error mastering question:', err);
    }
  },

  startPracticeWrongQuestions() {
    if (this.state.wrongBank.questions.length === 0) {
      this.showToast('Không có câu hỏi sai nào');
      return;
    }
    this.generateAndStartExam({
      count: Math.min(100, this.state.wrongBank.questions.length),
      mode: 'wrong',
      title: 'Luyện tập các câu hay sai'
    });
  },

  // ==========================================
  // BOOKMARKS VIEW
  // ==========================================
  async loadBookmarks() {
    try {
      let questions = [];
      const res = await API.getBookmarks({ limit: 100 }).catch(() => null);

      if (res && res.questions) {
        questions = res.questions;
      } else {
        const localBookmarks = JSON.parse(localStorage.getItem('local_bookmarks') || '{}');
        const allQ = this.getStaticQuestions();
        const bSet = new Set(Object.keys(localBookmarks).map(Number));
        questions = allQ.filter(q => bSet.has(q.id));
      }

      this.state.bookmarks.questions = this.applyPriorityFilterAndSort(
        questions,
        this.state.bookmarks.priority || 'smart_order'
      );
      this.renderBookmarksList();
    } catch (err) {
      console.error('Error loading bookmarks:', err);
    }
  },

  renderBookmarksList() {
    const container = document.getElementById('bookmarks-list');
    if (!container) return;

    const list = this.state.bookmarks.questions;
    document.getElementById('bookmarks-count-header').textContent = `${list.length} câu`;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card-question">
          <div class="empty-box">
            <h4>Chưa có câu hỏi nào được lưu</h4>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Bạn có thể đánh dấu lưu các câu hỏi quan trọng trong lúc học.</p>
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(q => {
      return `
        <div class="card-question" style="margin-bottom: 0.85rem;">
          <div class="question-header">
            <div class="header-tags">
              <span class="tag tag-blue">${q.chapter}</span>
              ${this.renderPriorityTag(q)}
              <span class="tag tag-amber">${q.difficulty}</span>
              <span class="tag tag-blue">Gốc #${q.originalNum}</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.removeBookmark(${q.id})">
              Bỏ lưu
            </button>
          </div>

          <div class="question-body">${q.question}</div>

          <div class="options-stack">
            ${Object.keys(q.options).map(k => `
              <div class="option-row ${k === q.answer ? 'active-correct' : ''}" style="pointer-events: none;">
                <div class="opt-badge">${k}</div>
                <div class="opt-text">${this.formatOptionText(q.options[k])} ${k === q.answer ? '✔' : ''}</div>
              </div>
            `).join('')}
          </div>

          ${this.renderKnowledgeBoxes({
            answer: q.answer,
            explanation: q.explanation,
            tip: q.tip,
            lengthNote: q.lengthNote,
            isLongestCorrect: q.isLongestCorrect
          })}
        </div>
      `;
    }).join('');
  },

  async removeBookmark(questionId) {
    try {
      await API.toggleBookmark(questionId).catch(() => {
        const localBookmarks = JSON.parse(localStorage.getItem('local_bookmarks') || '{}');
        delete localBookmarks[questionId];
        localStorage.setItem('local_bookmarks', JSON.stringify(localBookmarks));
      });
      this.showToast('Đã bỏ lưu câu hỏi');
      await this.refreshGlobalData();
      await this.loadBookmarks();
    } catch (err) {
      console.error('Bookmark remove error:', err);
    }
  },

  // ==========================================
  // SEARCH VIEW
  // ==========================================
  renderSearch() {
    const chapSelect = document.getElementById('search-chapter-select');
    if (chapSelect && chapSelect.children.length <= 1) {
      chapSelect.innerHTML = `<option value="all">Tất cả các chương</option>` +
        this.state.chapters.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
    }
    this.executeSearch();
  },

  async executeSearch() {
    const query = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
    const chapter = document.getElementById('search-chapter-select')?.value || 'all';
    const difficulty = document.getElementById('search-diff-select')?.value || 'all';
    const priority = document.getElementById('search-priority-select')?.value || 'smart_order';

    try {
      let questions = [];
      const res = await API.getQuestions({
        search: query,
        chapter: chapter === 'all' ? undefined : chapter,
        difficulty: difficulty === 'all' ? undefined : difficulty,
        limit: 100
      }).catch(() => null);

      if (res && res.questions) {
        questions = res.questions;
      } else {
        const allQ = this.getStaticQuestions();
        questions = allQ.filter(q => {
          if (chapter !== 'all' && q.chapter.toLowerCase() !== chapter.toLowerCase()) return false;
          if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
          if (!query) return true;
          return q.question.toLowerCase().includes(query) ||
            (q.topic && q.topic.toLowerCase().includes(query)) ||
            (q.explanation && q.explanation.toLowerCase().includes(query)) ||
            (q.tip && q.tip.toLowerCase().includes(query));
        }).slice(0, 100);
      }

      questions = this.applyPriorityFilterAndSort(questions, priority);
      this.state.search.questions = questions;
      const countEl = document.getElementById('search-count-header');
      if (countEl) countEl.textContent = `${questions.length} câu`;

      const container = document.getElementById('search-results-list');
      if (!container) return;

      if (questions.length === 0) {
        container.innerHTML = `
          <div class="card-question">
            <div class="empty-box">
              <h4>Không tìm thấy câu hỏi phù hợp</h4>
              <p style="font-size: 0.8rem; color: var(--text-muted);">Hãy thử từ khóa khác (ví dụ: VLAN, Snort, Wireshark...)</p>
            </div>
          </div>
        `;
        return;
      }

      container.innerHTML = questions.map(q => {
        return `
          <div class="card-question" style="margin-bottom: 0.85rem;">
            <div class="question-header">
              <div class="header-tags">
                <span class="tag tag-blue">${q.chapter}</span>
                ${this.renderPriorityTag(q)}
                <span class="tag tag-amber">${q.difficulty}</span>
                <span class="tag tag-blue">Gốc #${q.originalNum}</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" onclick="App.toggleBookmarkCurrentQuestion(${q.id})">
                ${q.isBookmarked ? 'Đã lưu' : 'Đánh dấu'}
              </button>
            </div>

            <div class="question-body">${q.question}</div>

            <div class="options-stack">
              ${Object.keys(q.options).map(k => `
                <div class="option-row ${k === q.answer ? 'active-correct' : ''}" style="pointer-events: none;">
                  <div class="opt-badge">${k}</div>
                  <div class="opt-text">${this.formatOptionText(q.options[k])} ${k === q.answer ? '✔' : ''}${this.renderOptionNoteBadge(q, k)}</div>
                </div>
              `).join('')}
            </div>

            ${this.renderKnowledgeBoxes({
              answer: q.answer,
              explanation: q.explanation,
              tip: q.tip,
              lengthNote: q.lengthNote,
              isLongestCorrect: q.isLongestCorrect
            })}
          </div>
        `;
      }).join('');
    } catch (err) {
      console.error('Search error:', err);
    }
  },

  // Reset all data
  async resetAllUserData() {
    if (confirm('CẢNH BÁO: Thao tác này sẽ xóa toàn bộ tiến độ học và các câu hay sai. Bạn có chắc muốn làm lại từ đầu?')) {
      await API.resetData().catch(() => null);
      localStorage.removeItem('local_wrong');
      localStorage.removeItem('local_bookmarks');
      localStorage.removeItem('local_history');
      localStorage.removeItem('local_exams');
      this.showToast('Đã đặt lại toàn bộ tiến độ');
      await this.refreshGlobalData();
      this.navigate('dashboard');
    }
  },

  // Global event bindings
  bindEvents() {
    // Track sticky header height so the mobile question nav can stick right below it
    this.updateHeaderHeightVar();
    window.addEventListener('resize', () => this.updateHeaderHeightVar());

    // Nav items
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const view = el.dataset.nav;
        this.navigate(view);
      });
    });

    // Theme & Audio buttons
    document.getElementById('btn-toggle-theme')?.addEventListener('click', () => this.toggleTheme());
    document.getElementById('btn-toggle-sound')?.addEventListener('click', () => this.toggleSound());

    // Lightbox modal close
    document.getElementById('lightbox-modal')?.addEventListener('click', () => this.closeLightbox());

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      if (this.state.currentView === 'study') {
        if (e.key === 'ArrowLeft') this.prevStudyQuestion();
        if (e.key === 'ArrowRight') this.nextStudyQuestion();
        if (e.key === ' ' || e.code === 'Space') {
          e.preventDefault();
          this.flipFlashcard();
        }
        if (['1', 'a', 'A'].includes(e.key)) this.handleStudyAnswer('A');
        if (['2', 'b', 'B'].includes(e.key)) this.handleStudyAnswer('B');
        if (['3', 'c', 'C'].includes(e.key)) this.handleStudyAnswer('C');
        if (['4', 'd', 'D'].includes(e.key)) this.handleStudyAnswer('D');
        if (['m', 'M'].includes(e.key)) this.toggleStudyTip();
        if (['h', 'H'].includes(e.key)) this.toggleHideLengthTags();
      } else if (this.state.currentView === 'exam' && this.state.exam.active) {
        if (e.key === 'ArrowLeft') this.prevExamQuestion();
        if (e.key === 'ArrowRight') this.nextExamQuestion();
        if (['1', 'a', 'A'].includes(e.key)) this.selectExamAnswer('A');
        if (['2', 'b', 'B'].includes(e.key)) this.selectExamAnswer('B');
        if (['3', 'c', 'C'].includes(e.key)) this.selectExamAnswer('C');
        if (['4', 'd', 'D'].includes(e.key)) this.selectExamAnswer('D');
      }
    });

    // Study filter change events
    document.getElementById('study-chapter-select')?.addEventListener('change', (e) => {
      this.state.study.chapter = e.target.value;
      this.state.study.topic = 'all';
      this.closeMobileSidebar();
      this.loadChapterQuestions();
    });
    document.getElementById('study-topic-select')?.addEventListener('change', (e) => {
      this.state.study.topic = e.target.value;
      this.closeMobileSidebar();
      this.loadChapterQuestions();
    });
    document.getElementById('study-diff-select')?.addEventListener('change', (e) => {
      this.state.study.difficulty = e.target.value;
      this.closeMobileSidebar();
      this.loadChapterQuestions();
    });
    document.getElementById('study-priority-select')?.addEventListener('change', (e) => {
      this.closeMobileSidebar();
      this.setStudyPriority(e.target.value);
    });
    document.getElementById('study-mode-select')?.addEventListener('change', (e) => {
      this.closeMobileSidebar();
      this.setStudyMode(e.target.value);
    });

    // Wrong bank chapter & priority filter
    document.getElementById('wrong-chapter-select')?.addEventListener('change', (e) => {
      this.state.wrongBank.chapter = e.target.value;
      this.loadWrongQuestions();
    });
    document.getElementById('wrong-priority-select')?.addEventListener('change', (e) => {
      this.state.wrongBank.priority = e.target.value;
      this.loadWrongQuestions();
    });

    // Bookmarks priority filter
    document.getElementById('bookmarks-priority-select')?.addEventListener('change', (e) => {
      this.state.bookmarks.priority = e.target.value;
      this.loadBookmarks();
    });

    // Search input & filters
    let searchDebounce;
    document.getElementById('search-input')?.addEventListener('input', () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => this.executeSearch(), 250);
    });
    document.getElementById('search-chapter-select')?.addEventListener('change', () => this.executeSearch());
    document.getElementById('search-diff-select')?.addEventListener('change', () => this.executeSearch());
    document.getElementById('search-priority-select')?.addEventListener('change', () => this.executeSearch());

    // Global click delegation for data-action buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      e.preventDefault();
      const action = btn.dataset.action;
      const chapter = btn.dataset.chapter;
      if (action === 'study-chapter') {
        window.App.startStudyChapter(chapter, 'smart_order');
      } else if (action === 'study-chapter-hard') {
        window.App.startStudyChapter(chapter, 'hard');
      } else if (action === 'study-chapter-longest') {
        window.App.startStudyChapter(chapter, 'longest');
      } else if (action === 'exam-chapter') {
        window.App.startChapterExam(chapter);
      }
    });
  }
};

const App = window.App;

// Start app on DOM load
document.addEventListener('DOMContentLoaded', () => {
  window.App.init();
});
