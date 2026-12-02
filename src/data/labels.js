const difficultyLabels = {
  Easy: 'Легко',
  Medium: 'Середньо',
}

export function getDifficultyLabel(difficulty) {
  return difficultyLabels[difficulty] ?? difficulty
}
