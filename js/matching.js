// Normaliza uma frase para comparação: minúsculas, sem pontuação nas
// bordas, contrações comuns unificadas, espaços colapsados.
function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[.!?,;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/isn't/g, 'is not')
    .replace(/aren't/g, 'are not')
    .replace(/wasn't/g, 'was not')
    .replace(/weren't/g, 'were not')
    .replace(/doesn't/g, 'does not')
    .replace(/don't/g, 'do not')
    .replace(/didn't/g, 'did not')
    .replace(/won't/g, 'will not')
    .replace(/can't/g, 'cannot')
    .replace(/hasn't/g, 'has not')
    .replace(/haven't/g, 'have not')
    .replace(/mustn't/g, 'must not')
    .replace(/shouldn't/g, 'should not')
    .replace(/'/g, '');
}

// Distância de edição (Levenshtein), usada só para tolerar erros de
// digitação, não erros gramaticais reais.
function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

// Tolerância proporcional ao tamanho da frase: uma letra a cada ~12
// caracteres, com o mínimo de 1, para não punir pequenos erros de digitação.
function maxAllowedDistance(text) {
  return Math.max(1, Math.floor(text.length / 12));
}

export function checkAnswer(userInput, acceptedAnswers) {
  const normalizedInput = normalize(userInput);
  if (!normalizedInput) return { correct: false, closeMatch: false };

  for (const answer of acceptedAnswers) {
    const normalizedAnswer = normalize(answer);
    if (normalizedInput === normalizedAnswer) {
      return { correct: true, closeMatch: false };
    }
  }

  for (const answer of acceptedAnswers) {
    const normalizedAnswer = normalize(answer);
    const distance = levenshtein(normalizedInput, normalizedAnswer);
    if (distance <= maxAllowedDistance(normalizedAnswer)) {
      return { correct: true, closeMatch: true };
    }
  }

  return { correct: false, closeMatch: false };
}
