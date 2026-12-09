const difficultyLabels = {
  Easy: 'Легко',
  Medium: 'Середньо',
}

export function getDifficultyLabel(difficulty) {
  return difficultyLabels[difficulty] ?? difficulty
}

const mealTypeLabels = {
  breakfast: 'Сніданок',
  lunch: 'Обід',
  dinner: 'Вечеря',
  snack: 'Перекус',
  dessert: 'Десерт',
  'side-dish': 'Гарнір',
  appetizer: 'Закуска',
  beverage: 'Напій',
}

export const mealTypes = [
  'breakfast',
  'lunch',
  'dinner',
  'snack',
  'dessert',
]

export function getMealTypeLabel(type) {
  return mealTypeLabels[type.toLowerCase()] ?? type
}

export function getMealTypeValue(type) {
  return type.toLowerCase().replaceAll(' ', '-')
}
