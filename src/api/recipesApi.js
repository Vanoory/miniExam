const API_URL = 'https://dummyjson.com/recipes'

const LIST_FIELDS =
  'name,image,cuisine,difficulty,rating,prepTimeMinutes,cookTimeMinutes'

async function request(url, notFoundText = 'Рецепт не знайдено') {
  let response

  try {
    response = await fetch(url)
  } catch {
    throw new Error('Не вдалося зʼєднатися з сервером.')
  }

  if (response.status === 404) {
    throw new Error(notFoundText)
  }

  if (!response.ok) {
    throw new Error(`Сервер повернув помилку ${response.status}`)
  }

  return response.json()
}

export function getRecipes() {
  return request(`${API_URL}?limit=0&select=${LIST_FIELDS}`)
}

export function getRecipeById(id) {
  const detailUrl = `${API_URL}/${id}`

  return request(
    detailUrl,
    `Рецепт з id ${id} не знайдено`,
  )
}
