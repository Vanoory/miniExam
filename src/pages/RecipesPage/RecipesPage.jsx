import { useEffect, useState } from 'react'
import { getRecipes } from '../../api/recipesApi'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'

function RecipesPage() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadRecipes() {
      setLoading(true)
      setError('')

      try {
        const data = await getRecipes()
        setRecipes(data.recipes)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }

    loadRecipes()
  }, [])

  return (
    <>
      <h1 className="title">Рецепти</h1>

      {loading && <Loader text="Завантажуємо рецепти..." />}
      {error && <ErrorMessage text={error} />}

      {!loading && !error && (
        <p className="mb-4">Знайдено рецептів: {recipes.length}</p>
      )}
    </>
  )
}

export default RecipesPage
