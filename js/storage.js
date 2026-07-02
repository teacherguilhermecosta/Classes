const STORAGE_KEY = 'genglish_state_v1';

function defaultState() {
  return {
    totalPoints: 0,
    bestStreak: 0,
    badges: [],
    playDates: [],
    structureStats: {}, // { [structureId]: { attempts, correct } }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function recordPlayToday(state) {
  const today = new Date().toISOString().slice(0, 10);
  if (!state.playDates.includes(today)) {
    state.playDates.push(today);
  }
}

export function recordAttempt(state, structureId, correct) {
  const stats = state.structureStats[structureId] || { attempts: 0, correct: 0 };
  stats.attempts += 1;
  if (correct) stats.correct += 1;
  state.structureStats[structureId] = stats;
}
