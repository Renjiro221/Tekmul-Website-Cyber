let currentIndex = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let startTime = null;
let isAnswered = false;

function navigateTo(screenName) {
  document.querySelectorAll('.screen').forEach((sec) => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach((btn) => btn.classList.remove('active'));

  const targetScreen = document.getElementById(`screen-${screenName}`);
  if (targetScreen) targetScreen.classList.add('active');

  const activeNav = document.querySelector(`.nav-btn[data-screen="${screenName}"]`);
  if (activeNav) activeNav.classList.add('active');

  if (screenName === 'pencapaian') {
    loadSavedAchievement();
  }
}

function startSimulator() {
  currentIndex = 0;
  score = 0;
  correctCount = 0;
  wrongCount = 0;
  startTime = Date.now();
  navigateTo('simulator');
  renderEmailCard(false);
}

function renderEmailCard(withSlideIn) {
  const item = PHISHING_DATA[currentIndex];
  isAnswered = false;

  document.getElementById('sim-progress-text').textContent = `Pesan ${currentIndex + 1} dari ${PHISHING_DATA.length}`;
  document.getElementById('sim-score').textContent = score;
  document.getElementById('sim-progress-fill').style.width = `${((currentIndex + 1) / PHISHING_DATA.length) * 100}%`;

  document.getElementById('email-sender').textContent = item.sender;
  document.getElementById('email-subject').textContent = item.subject;
  document.getElementById('email-body').textContent = item.body;
  document.getElementById('email-link').textContent = item.link;

  document.getElementById('sim-choices').classList.remove('hidden');
  document.getElementById('sim-feedback').classList.add('hidden');

  const card = document.getElementById('email-card');
  card.classList.remove('card-exit', 'card-enter');
  if (withSlideIn) {
    void card.offsetWidth;
    card.classList.add('card-enter');
  }
}

function submitAnswer(userGuessPhishing) {
  if (isAnswered) return;
  isAnswered = true;

  const item = PHISHING_DATA[currentIndex];
  const isCorrect = userGuessPhishing === item.isPhishing;
  const feedbackBox = document.getElementById('sim-feedback');
  const titleEl = document.getElementById('feedback-title');

  document.getElementById('sim-choices').classList.add('hidden');
  feedbackBox.classList.remove('hidden', 'correct', 'wrong');

  if (isCorrect) {
    score += 20;
    correctCount += 1;
    document.getElementById('sim-score').textContent = score;
    feedbackBox.classList.add('correct');
    titleEl.textContent = '✅ Jawaban Benar! (+20 Poin)';
  } else {
    wrongCount += 1;
    feedbackBox.classList.add('wrong');
    titleEl.textContent = '❌ Jawaban Kurang Tepat';
  }

  document.getElementById('feedback-desc').textContent = item.explanation;
  document.getElementById('feedback-advice').textContent = `Saran Modul: ${item.advice}`;
  document.getElementById('btn-next-email').textContent =
    currentIndex < PHISHING_DATA.length - 1 ? 'Lanjut →' : 'Lihat Hasil & Pencapaian →';
}

function nextEmail() {
  const card = document.getElementById('email-card');
  card.classList.add('card-exit');

  setTimeout(() => {
    currentIndex += 1;
    if (currentIndex < PHISHING_DATA.length) {
      renderEmailCard(true);
    } else {
      finishSimulator();
    }
  }, 350);
}

function evaluatePassword(password) {
  const hasLen = password.length >= 12;
  const hasCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasNum = /[0-9]/.test(password);
  const hasSym = /[^A-Za-z0-9]/.test(password);

  updateCheckItem('chk-len', hasLen, 'Minimal 12 karakter');
  updateCheckItem('chk-case', hasCase, 'Huruf besar dan kecil');
  updateCheckItem('chk-num', hasNum, 'Mengandung angka');
  updateCheckItem('chk-sym', hasSym, 'Mengandung simbol (!@#$%^&*)');

  const passed = [hasLen, hasCase, hasNum, hasSym].filter(Boolean).length;
  const bar = document.getElementById('pw-bar-fill');
  const label = document.getElementById('pw-label');
  const lockIcon = document.getElementById('pw-lock-icon');
  const banner = document.getElementById('pw-strong-banner');

  bar.classList.remove('pw-pulse');

  if (!password) {
    bar.style.width = '0%';
    bar.style.backgroundColor = '#cbd5e1';
    label.textContent = 'Belum diisi';
    lockIcon.textContent = '🔓';
    banner.classList.add('hidden');
    return;
  }

  if (passed <= 1) {
    bar.style.width = '30%';
    bar.style.backgroundColor = '#dc2626';
    label.textContent = 'Lemah';
    lockIcon.textContent = '🔓';
    banner.classList.add('hidden');
  } else if (passed <= 3) {
    bar.style.width = '65%';
    bar.style.backgroundColor = '#d97706';
    label.textContent = 'Sedang';
    lockIcon.textContent = '🔓';
    banner.classList.add('hidden');
  } else {
    bar.style.width = '100%';
    bar.style.backgroundColor = '#16a34a';
    label.textContent = 'Kuat';
    lockIcon.textContent = '🔒';
    void bar.offsetWidth;
    bar.classList.add('pw-pulse');
    banner.classList.remove('hidden');
  }
}

function updateCheckItem(id, valid, text) {
  const el = document.getElementById(id);
  el.textContent = `${valid ? '☑️' : '⬜'} ${text}`;
  el.style.color = valid ? '#16a34a' : '#475569';
}
