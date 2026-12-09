import { getMealTypeLabel, mealTypes } from '../../data/labels'

function RecipeFilters({ activeType, onChange }) {
  return (
    <div className="buttons mb-5">
      <button
        type="button"
        className={`button ${activeType ? 'is-light' : 'is-dark'}`}
        onClick={() => onChange('')}
      >
        Усі
      </button>

      {mealTypes.map((type) => (
        <button
          type="button"
          className={`button ${activeType === type ? 'is-dark' : 'is-light'}`}
          key={type}
          onClick={() => onChange(type)}
        >
          {getMealTypeLabel(type)}
        </button>
      ))}
    </div>
  )
}

export default RecipeFilters
