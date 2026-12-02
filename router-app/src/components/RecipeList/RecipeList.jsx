import RecipeCard from '../RecipeCard/RecipeCard'

function RecipeList({ recipes }) {
    return (
        <div className="columns is-multiline">
            {recipes.map((recipe) => (
                <div key={recipe.id} className="column is-half-tablet is-one-third-desktop">
                    <RecipeCard recipe={recipes} />
                </div>
            ))}
        </div>
    )
}

export default RecipeList