const API_URL = 'https://dummyjson.com/recipes'

const LIST_FIELDS =
  'name,image,cuisine,difficulty,rating,prepTimeMinutes,cookTimeMinutes'

export const PAGE_SIZE = 12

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

export function getRecipes({ q = '', type = '', page = 1 } = {}) {
  const params = new URLSearchParams({
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    select: LIST_FIELDS,
  })

  if (q) {
    return request(`${API_URL}/search?q=${encodeURIComponent(q)}&${params}`)
  }

  if (type) {
    return request(`${API_URL}/meal-type/${type}?${params}`)
  }

  return request(`${API_URL}?${params}`)
}

export function getRecipeById(id) {
  const detailUrl = `${API_URL}/${id}`

  return request(
    detailUrl,
    `Рецепт з id ${id} не знайдено`,
  )
}
