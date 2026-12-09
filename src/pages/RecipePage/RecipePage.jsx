import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getRecipeById } from '../../api/recipesApi'
import {
  getDifficultyLabel,
  getMealTypeLabel,
  getMealTypeValue,
} from '../../data/labels'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'

function RecipePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadRecipe() {
      setLoading(true)
      setError('')

      try {
        const data = await getRecipeById(id)

        if (ignore) {
          return
        }

        setRecipe(data)
      } catch (e) {
        if (ignore) {
          return
        }

        setError(e.message)
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadRecipe()

    return () => {
      ignore = true
    }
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
          <nav className="breadcrumb mb-4" aria-label="breadcrumbs">
            <ul>
              <li>
                <Link to="/">Головна</Link>
              </li>
              <li>
                <Link to="/recipes">Рецепти</Link>
              </li>
              <li className="is-active">
                <a aria-current="page">{recipe.name}</a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="button is-light mb-5"
            onClick={() => navigate(-1)}
          >
            ← Назад
          </button>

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

              <p className="mb-2">
                <strong>Тип страви:</strong>
              </p>
              <div className="tags">
                {recipe.mealType.map((type) => (
                  <Link
                    key={type}
                    className="tag is-light"
                    to={`/recipes?type=${getMealTypeValue(type)}`}
                  >
                    {getMealTypeLabel(type)}
                  </Link>
                ))}
              </div>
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

          <div className="content mt-5">
            <h2 className="title is-4">Приготування</h2>
            <ol>
              {recipe.instructions.map((instruction, index) => (
                <li key={`${instruction}-${index}`}>{instruction}</li>
              ))}
            </ol>
          </div>

          <div className="level mt-5">
            <div className="level-left">
              {recipe.id > 1 && (
                <Link
                  className="button is-light"
                  to={`/recipes/${recipe.id - 1}`}
                >
                  ← Попередній
                </Link>
              )}
            </div>

            <div className="level-right">
              {recipe.id < 50 && (
                <Link
                  className="button is-light"
                  to={`/recipes/${recipe.id + 1}`}
                >
                  Наступний →
                </Link>
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default RecipePage
