import RecipeCard from '../RecipeCard/RecipeCard'

function RecipeList({ recipes }) {
  return (
    <div className="columns is-multiline">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  )
}

export default RecipeList
