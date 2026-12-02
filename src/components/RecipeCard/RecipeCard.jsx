import { Link } from 'react-router'
import { getDifficultyLabel } from '../../data/labels'

function RecipeCard({ recipe }) {
  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes

  return (
    <div className="column is-one-third-desktop is-half-tablet">
      <article className="card recipe-card">
        <div className="card-image">
          <figure className="image is-4by3">
            <img src={recipe.image} alt={recipe.name} />
          </figure>
        </div>

        <div className="card-content">
          <h2 className="title is-5">{recipe.name}</h2>

          <div className="content">
            <p className="mb-2">
              <strong>Кухня:</strong> {recipe.cuisine}
            </p>
            <p className="mb-2">
              <strong>Складність:</strong>{' '}
              {getDifficultyLabel(recipe.difficulty)}
            </p>
            <p className="mb-2">
              <strong>Рейтинг:</strong> {recipe.rating}
            </p>
            <p className="mb-0">
              <strong>Час:</strong> {totalTime} хв
            </p>
            <Link
              to={`/recipes/${recipe.id}`}
              className="button is-light mt-4"
            >
              Детальніше
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}

export default RecipeCard
