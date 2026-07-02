export const BADGE_DEFS = {
  first_structure: { label: 'Primeiros Passos', desc: 'Completou sua primeira estrutura gramatical.' },
  flawless_structure: { label: 'Sem Erros', desc: 'Completou uma estrutura sem nenhum erro.' },
  streak_10: { label: 'Sequência de Fogo', desc: 'Acertou 10 frases seguidas.' },
  full_session: { label: 'Gramática Completa', desc: 'Praticou as 8 estruturas em uma única sessão.' },
  dedicated_3days: { label: 'Estudante Dedicado', desc: 'Praticou em 3 dias diferentes.' },
  master_500: { label: 'Mestre do Inglês', desc: 'Alcançou 500 pontos no total.' },
};

// Recebe o estado global e retorna a lista de ids de badges recém-conquistados
// (que ainda não estavam em state.badges), já atualizando state.badges.
export function evaluateBadges(state, session) {
  const newlyEarned = [];
  const earn = (id) => {
    if (!state.badges.includes(id)) {
      state.badges.push(id);
      newlyEarned.push(id);
    }
  };

  if (session.structuresCompleted.length >= 1) earn('first_structure');
  if (session.hadFlawlessStructure) earn('flawless_structure');
  if (session.bestStreakInSession >= 10) earn('streak_10');
  if (session.structuresCompleted.length >= 8) earn('full_session');
  if (state.playDates.length >= 3) earn('dedicated_3days');
  if (state.totalPoints >= 500) earn('master_500');

  return newlyEarned;
}
