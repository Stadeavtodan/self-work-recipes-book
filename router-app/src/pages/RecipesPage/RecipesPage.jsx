import { useEffect, useState } from 'react'
import RecipeList from '../../components/RecipeList/RecipeList'
import Loader from '../../components/Loader/Loader'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'

function RecipesPage() {
    const [recipes, setRecipes] = useState([])
    const [total, setTotal] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    return(
        <>
            {loading && <Loader text="Завантажуємо студентів…" />}
            {error && <ErrorMessage text={error} />}

            {!loading && !error && (
                <>
                    <p className="mb-4 has-text-grey">
                        {q ? `За запитом «${q}» знайдено: ${total}` : `Усього студентів: ${total}`}
                    </p>

                    {recipes.length === 0 ? (
                        <div className="notification is-warning is-light">Нікого не знайдено.</div>
                    ) : (
                        <RecipeList recipes={recipes} />
                    )}
                </>
            )}
        </>
    )
}

export default RecipesPage