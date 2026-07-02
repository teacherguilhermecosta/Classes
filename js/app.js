import { STRUCTURES, scenariosFor } from './data.js';
import { checkAnswer } from './matching.js';
import { loadState, saveState, recordPlayToday, recordAttempt } from './storage.js';
import { getImageUrl } from './images.js';
import { BADGE_DEFS, evaluateBadges } from './badges.js';

const state = loadState();

const el = {
  screens: {
    home: document.getElementById('screen-home'),
    game: document.getElementById('screen-game'),
    structureComplete: document.getElementById('screen-structure-complete'),
    summary: document.getElementById('screen-summary'),
  },
  homeTotalPoints: document.getElementById('home-total-points'),
  homeBadgeCount: document.getElementById('home-badge-count'),
  startBtn: document.getElementById('start-btn'),

  structureLabel: document.getElementById('structure-label'),
  structureProgress: document.getElementById('structure-progress'),
  sentenceProgress: document.getElementById('sentence-progress'),
  sceneImage: document.getElementById('scene-image'),
  ptSentence: document.getElementById('pt-sentence'),
  answerInput: document.getElementById('answer-input'),
  actionBtn: document.getElementById('action-btn'),
  feedback: document.getElementById('feedback'),
  sessionPoints: document.getElementById('session-points'),
  streakCount: document.getElementById('streak-count'),

  structureCompleteTitle: document.getElementById('structure-complete-title'),
  structureCompleteStats: document.getElementById('structure-complete-stats'),
  continueBtn: document.getElementById('continue-btn'),

  summaryPoints: document.getElementById('summary-points'),
  summaryBadges: document.getElementById('summary-badges'),
  playAgainBtn: document.getElementById('play-again-btn'),
};

let session = null;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showScreen(name) {
  Object.entries(el.screens).forEach(([key, node]) => {
    node.classList.toggle('active', key === name);
  });
}

function renderHome() {
  el.homeTotalPoints.textContent = state.totalPoints;
  el.homeBadgeCount.textContent = `${state.badges.length}/${Object.keys(BADGE_DEFS).length}`;
}

function startSession() {
  session = {
    order: shuffle(STRUCTURES.map((s) => s.id)),
    structureIndex: 0,
    points: 0,
    streak: 0,
    bestStreakInSession: 0,
    structuresCompleted: [],
    hadFlawlessStructure: false,
  };
  showScreen('game');
  loadStructure();
}

async function loadStructure() {
  const structureId = session.order[session.structureIndex];
  const structure = STRUCTURES.find((s) => s.id === structureId);
  const options = scenariosFor(structureId);
  const scenario = options[Math.floor(Math.random() * options.length)];

  session.currentStructureId = structureId;
  session.currentScenario = scenario;
  session.currentSentences = shuffle(scenario.sentences);
  session.sentenceIndex = 0;
  session.structureCorrect = 0;
  session.structureTotal = session.currentSentences.length;

  el.structureLabel.textContent = structure.label;
  el.structureProgress.textContent = `Estrutura ${session.structureIndex + 1} de ${session.order.length}`;
  el.sceneImage.src = '';
  el.sceneImage.alt = 'Carregando imagem...';
  getImageUrl(scenario).then((url) => {
    el.sceneImage.src = url;
    el.sceneImage.alt = 'Cena da atividade';
  });

  loadSentence();
}

function loadSentence() {
  if (session.sentenceIndex >= session.currentSentences.length) {
    finishStructure();
    return;
  }
  const sentence = session.currentSentences[session.sentenceIndex];
  el.sentenceProgress.textContent = `Frase ${session.sentenceIndex + 1} de ${session.currentSentences.length}`;
  el.ptSentence.textContent = sentence.pt;
  el.answerInput.value = '';
  el.answerInput.disabled = false;
  el.feedback.textContent = '';
  el.feedback.className = 'feedback';
  el.actionBtn.textContent = 'Verificar';
  el.actionBtn.dataset.mode = 'check';
  updateHud();
  el.answerInput.focus();
}

function updateHud() {
  el.sessionPoints.textContent = session.points;
  el.streakCount.textContent = session.streak;
}

function handleCheck() {
  const sentence = session.currentSentences[session.sentenceIndex];
  const userInput = el.answerInput.value.trim();
  if (!userInput) return;

  const { correct, closeMatch } = checkAnswer(userInput, sentence.answers);
  recordAttempt(state, session.currentStructureId, correct);

  if (correct) {
    session.streak += 1;
    session.bestStreakInSession = Math.max(session.bestStreakInSession, session.streak);
    session.structureCorrect += 1;
    const streakBonus = Math.min(session.streak - 1, 5);
    const gained = 10 + streakBonus;
    session.points += gained;
    el.feedback.textContent = closeMatch
      ? `Quase! Aceito, mas confira: "${sentence.answers[0]}" (+${gained} pontos)`
      : `Certo! (+${gained} pontos)`;
    el.feedback.className = 'feedback correct';
  } else {
    session.streak = 0;
    el.feedback.textContent = `Não foi dessa vez. Resposta certa: "${sentence.answers[0]}"`;
    el.feedback.className = 'feedback incorrect';
  }

  updateHud();
  el.answerInput.disabled = true;
  el.actionBtn.textContent = 'Próxima';
  el.actionBtn.dataset.mode = 'next';
}

function handleNext() {
  session.sentenceIndex += 1;
  loadSentence();
}

function finishStructure() {
  const flawless = session.structureCorrect === session.structureTotal;
  if (flawless) session.hadFlawlessStructure = true;
  session.structuresCompleted.push(session.currentStructureId);

  const structure = STRUCTURES.find((s) => s.id === session.currentStructureId);
  el.structureCompleteTitle.textContent = `${structure.label} concluído!`;
  el.structureCompleteStats.textContent = flawless
    ? `Você acertou todas as ${session.structureTotal} frases! 🎯`
    : `Você acertou ${session.structureCorrect} de ${session.structureTotal} frases.`;

  showScreen('structureComplete');
}

function handleContinue() {
  session.structureIndex += 1;
  if (session.structureIndex >= session.order.length) {
    finishSession();
  } else {
    showScreen('game');
    loadStructure();
  }
}

function finishSession() {
  state.totalPoints += session.points;
  state.bestStreak = Math.max(state.bestStreak, session.bestStreakInSession);
  recordPlayToday(state);

  const newBadges = evaluateBadges(state, session);
  saveState(state);

  el.summaryPoints.textContent = session.points;
  el.summaryBadges.innerHTML = '';
  if (newBadges.length === 0) {
    el.summaryBadges.innerHTML = '<p class="muted">Nenhum selo novo desta vez. Continue praticando!</p>';
  } else {
    newBadges.forEach((id) => {
      const def = BADGE_DEFS[id];
      const li = document.createElement('div');
      li.className = 'badge-item';
      li.innerHTML = `<strong>🏅 ${def.label}</strong><span>${def.desc}</span>`;
      el.summaryBadges.appendChild(li);
    });
  }

  showScreen('summary');
}

el.startBtn.addEventListener('click', startSession);

el.actionBtn.addEventListener('click', () => {
  if (el.actionBtn.dataset.mode === 'check') handleCheck();
  else handleNext();
});

el.answerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') el.actionBtn.click();
});

el.continueBtn.addEventListener('click', handleContinue);

el.playAgainBtn.addEventListener('click', () => {
  renderHome();
  startSession();
});

renderHome();
showScreen('home');
