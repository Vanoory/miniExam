import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getRecipeById } from '../../api/recipesApi'
import { getDifficultyLabel } from '../../data/labels'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'

function RecipePage() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadRecipe() {
      setLoading(true)
      setError('')

      try {
        const data = await getRecipeById(id)
        setRecipe(data)
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }

    loadRecipe()
  }, [id])

  const totalTime = recipe
    ? recipe.prepTimeMinutes + recipe.cookTimeMinutes
    : 0

  return (
    <>
      {loading && <Loader text="Завантажуємо рецепт..." />}
      {error && <ErrorMessage text={error} />}

      {!loading && !error && recipe && (
        <>
          <div className="columns">
            <div className="column is-half">
              <figure className="image">
                <img src={recipe.image} alt={recipe.name} />
              </figure>
            </div>

            <div className="column">
              <h1 className="title">{recipe.name}</h1>
              <div className="content">
                <p>
                  <strong>Кухня:</strong> {recipe.cuisine}
                </p>
                <p>
                  <strong>Складність:</strong>{' '}
                  {getDifficultyLabel(recipe.difficulty)}
                </p>
                <p>
                  <strong>Рейтинг:</strong> {recipe.rating}
                </p>
                <p>
                  <strong>Загальний час:</strong> {totalTime} хв
                </p>
                <p>
                  <strong>Порції:</strong> {recipe.servings}
                </p>
                <p>
                  <strong>Калорії:</strong> {recipe.caloriesPerServing} ккал
                </p>
              </div>
            </div>
          </div>

          <div className="content mt-5">
            <h2 className="title is-4">Інгредієнти</h2>
            <ul>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={`${ingredient}-${index}`}>{ingredient}</li>
              ))}
            </ul>
          </div>
        </>
      )}
    </>
  )
}

export default RecipePage
